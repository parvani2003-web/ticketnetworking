from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.models.issue_category import IssueCategory
from app.models.sla import SLA
from app.models.ticket import Ticket, StatusEnum
from app.models.user import User, UserRoleEnum
from app.schemas.ticket_schema import TicketCreate, TicketOut
from app.db.session import get_db
from app.core.deps import get_current_user
from app.schemas.feedback_schema import FeedbackCreate
from datetime import datetime, timedelta
from app.schemas.ticket_schema import TicketAssign
from app.models.ticket import TeamEnum
from app.schemas.ticket_schema import TicketOut
from app.models.feedback import Feedback



router = APIRouter(prefix="/tickets", tags=["tickets"])


# =========================
# Create Ticket
# =========================
@router.post("/", response_model=TicketOut)
def create_ticket(
    payload: TicketCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # ✅ Validate issue category
    category = db.query(IssueCategory).filter(
        IssueCategory.category_name == payload.issue_category_name
    ).first()
    if not category:
        raise HTTPException(status_code=400, detail="Invalid issue category name")

    # ✅ Find matching SLA
    sla = db.query(SLA).filter_by(
        severity=payload.severity,
        priority=payload.priority
    ).first()
    if not sla:
        raise HTTPException(status_code=400, detail="No SLA found for given severity and priority")

    # ✅ Use user's location if ticket doesn't have one
    ticket_location = payload.location or current_user.location
    print(">>> LOCATION RECEIVED:", payload.location, "USER LOC:", current_user.location)

    # ✅ Create ticket object
    ticket = Ticket(
        title=payload.title,
        issue_description=payload.issue_description,
        issue_category_id=category.category_id,
        severity=payload.severity,
        priority=payload.priority,
        preferred_time=payload.preferred_time,
        created_by=current_user.user_id,
        sla_id=sla.sla_id,
        location=ticket_location
    )

    print(">>> TICKET LOCATION TO SAVE:", ticket.location)

    db.add(ticket)
    db.commit()
    db.refresh(ticket)

    # return TicketOut.model_validate(ticket, from_attributes=True)
    return TicketOut.from_orm_custom(ticket)



# =========================
# List Tickets Created by Current User
# =========================
@router.get("/my", response_model=List[TicketOut])
def list_my_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    tickets = (
        db.query(Ticket)
        .filter(Ticket.created_by == current_user.user_id)
        .order_by(Ticket.created_at.desc())
        .all()
    )
    return [TicketOut.from_orm_custom(t) for t in tickets]




# =========================
# Get Single Ticket by ID
# =========================
@router.get("/{ticket_id}", response_model=TicketOut)
def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # ✅ Fetch ticket with relationships joined to avoid None errors
    ticket = (
        db.query(Ticket)
        .filter(Ticket.ticket_id == ticket_id)
        .first()
    )

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    # ✅ Safely fallback: if no location, use creator's location
    if not ticket.location:
        # We use ticket.creator (defined in model) instead of ticket.user
        if ticket.creator and ticket.creator.location:
            ticket.location = ticket.creator.location

    # ✅ Return with ORM-safe serialization
    return TicketOut.from_orm_custom(ticket)

@router.post("/{ticket_id}/feedback")
def give_feedback(
    ticket_id: int,
    feedback: FeedbackCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 1️⃣ Check ticket belongs to this customer
    ticket = (
        db.query(Ticket)
        .filter(Ticket.ticket_id == ticket_id, Ticket.created_by == current_user.id)
        .first()
    )
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    # 2️⃣ Check if feedback already exists
    existing_feedback = (
        db.query(Feedback).filter(Feedback.ticket_id == ticket_id).first()
    )
    if existing_feedback:
        raise HTTPException(status_code=400, detail="Feedback already submitted")

    # 3️⃣ Create new feedback entry
    new_feedback = Feedback(
        ticket_id=ticket_id,
        rating=feedback.rating,
        comment=feedback.comment,
    )

    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)

    return {"message": "Feedback submitted successfully"}


# =========================
# List All Tickets (with Filters for Managers/Agents)
# =========================


@router.get("/", response_model=List[TicketOut])
def list_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    location: Optional[str] = None,
    status: Optional[str] = None,
):
    if current_user.role not in [UserRoleEnum.agent, UserRoleEnum.manager]:
        raise HTTPException(status_code=403, detail="Not authorized")

    query = db.query(Ticket)

    if location:
        query = query.filter(Ticket.location == location)
    if status:
        query = query.filter(Ticket.status == status)

    tickets = query.order_by(Ticket.created_at.desc()).all()
    
    # ✅ Pydantic v2: use model_validate with from_attributes=True
    return [TicketOut.model_validate(t, from_attributes=True) for t in tickets]


@router.put("/{ticket_id}/assign", response_model=TicketOut)
def assign_ticket(
    ticket_id: int,
    assignment: TicketAssign,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    print("=== ASSIGN DEBUG START ===")
    print("User:", current_user.user_id, "Role:", current_user.role)
    print("Assignment payload:", assignment.dict())

    if current_user.role not in [UserRoleEnum.manager, UserRoleEnum.agent]:
        raise HTTPException(status_code=403, detail="Not authorized")

    ticket = db.query(Ticket).filter(Ticket.ticket_id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    print("Ticket found:", ticket.ticket_id, "| SLA ID:", ticket.sla_id)
    print("Ticket.sla:", ticket.sla)

    ticket.assigned_team = assignment.assigned_team
    ticket.assigned_to = assignment.engineer_id
    ticket.status = StatusEnum.Assigned
    ticket.sla_start_time = datetime.utcnow()

    try:
        if ticket.sla:
            print("SLA object exists:", ticket.sla)
            sla_hours = getattr(ticket.sla, "response_time", 4)
        else:
            print("No SLA linked, using default 4 hours")
            sla_hours = 4

        print("Calculated SLA hours:", sla_hours)
        ticket.sla_due_time = ticket.sla_start_time + timedelta(hours=sla_hours)

        db.commit()
        db.refresh(ticket)
        print("=== ASSIGN SUCCESS ===")
        return TicketOut.from_orm_custom(ticket)


    except Exception as e:
        import traceback
        print("🔥 ASSIGN ERROR:", e)
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Assign failed: {str(e)}")


# =========================
# Update Ticket Status
# =========================
@router.patch("/{ticket_id}/status", response_model=TicketOut)
def update_status(
    ticket_id: int,
    status: StatusEnum,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ticket = db.query(Ticket).filter(Ticket.ticket_id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    ticket.status = status
    db.commit()
    db.refresh(ticket)

    return TicketOut.model_validate(ticket, from_attributes=True)

