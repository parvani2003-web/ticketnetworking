from faker import Faker
from sqlalchemy.orm import Session
from ..db.session import SessionLocal
from ..models.user import User, RoleEnum
from ..models.issue_category import IssueCategory
from ..models.sla import SLA
from ..models.ticket import Ticket, SeverityEnum, PriorityEnum
from ..models.assignment import Assignment
from ..models.ticket_action_log import TicketActionLog
from ..models.feedback import Feedback
from ..utils.security import get_password_hash
import random

fake = Faker()

def seed(db: Session):
    # 1) create roles: ensure at least one of each role
    roles = [RoleEnum.customer, RoleEnum.agent, RoleEnum.engineer, RoleEnum.manager]
    users = []
    # create 8 users, ensure each role exists
    for i in range(8):
        role = roles[i % len(roles)]
        u = User(
            name=fake.name(),
            email=f"seed{i}_{fake.email()}",
            password_hash=get_password_hash("password123"),
            role=role,
            contact_number=fake.phone_number(),
            location=fake.city()
        )
        db.add(u)
        users.append(u)
    db.commit()
    for u in users:
        db.refresh(u)

    # 2) issue categories
    categories = ["Connectivity", "ONT Issue", "Speed Issue", "Hardware Replacement", "Outage"]
    cat_objs = []
    for c in categories:
        obj = IssueCategory(category_name=c)
        db.add(obj)
        cat_objs.append(obj)
    db.commit()
    for c in cat_objs:
        db.refresh(c)

    # 3) SLAs
    sla_levels = [
        {"name": "SLA High", "time_limit_hr": 4},
        {"name": "SLA Medium", "time_limit_hr": 12},
        {"name": "SLA Low", "time_limit_hr": 24},
    ]
    sla_objs = []
    for s in sla_levels:
        obj = SLA(name=s["name"], time_limit_hr=s["time_limit_hr"])
        db.add(obj)
        sla_objs.append(obj)
    db.commit()
    for s in sla_objs:
        db.refresh(s)

    # 4) Tickets
    customers = [u for u in users if u.role == RoleEnum.customer]
    engineers = [u for u in users if u.role == RoleEnum.engineer]
    agents = [u for u in users if u.role == RoleEnum.agent]
    if not customers:
        customers = users[:2]

    ticket_objs = []
    for i in range(15):
        created_by = random.choice(customers).user_id
        assigned_to = random.choice(engineers).user_id if engineers and random.random() < 0.6 else None
        sla_choice = random.choice(sla_objs)
        cat_choice = random.choice(cat_objs)
        t = Ticket(
            title=fake.sentence(nb_words=5),
            issue_description=fake.paragraph(nb_sentences=2),
            issue_category_id=cat_choice.category_id,
            sla_id=sla_choice.sla_id,
            severity=random.choice(list(SeverityEnum)),
            priority=random.choice(list(PriorityEnum)),
            sla_hours=sla_choice.time_limit_hr,
            assigned_to=assigned_to,
            created_by=created_by
        )
        db.add(t)
        ticket_objs.append(t)
    db.commit()
    for t in ticket_objs:
        db.refresh(t)

    # 5) Assignments (for assigned tickets)
    for t in ticket_objs:
        if t.assigned_to:
            # pick a random agent/manager as the assigner
            assigner = random.choice(agents) if agents else users[0]
            asn = Assignment(
                ticket_id=t.ticket_id,
                assigned_to=t.assigned_to,
                assigned_by=assigner.user_id
            )
            db.add(asn)
    db.commit()

    # 6) Action logs & Feedback (some tickets)
    for t in ticket_objs[:8]:
        # create 1-2 action logs
        for _ in range(random.randint(1,2)):
            act = TicketActionLog(
                ticket_id=t.ticket_id,
                updated_by=random.choice(users).user_id,
                status=t.status,
                action_note=fake.sentence(nb_words=8)
            )
            db.add(act)
    db.commit()

    # Some feedback for resolved tickets
    for t in ticket_objs:
        if random.random() < 0.25:
            fb = Feedback(
                ticket_id=t.ticket_id,
                user_id=t.created_by,
                rating=random.randint(1,5),
                comment=fake.sentence(nb_words=8)
            )
            db.add(fb)
    db.commit()

    print("Seeding complete.")
