# from datetime import datetime
# from pydantic import BaseModel
# from typing import Optional
# from enum import Enum
# from pydantic import BaseModel, ConfigDict
# from app.models.ticket import StatusEnum, SeverityEnum, PriorityEnum

# from pydantic import BaseModel
# from typing import Optional
# from app.models.ticket import TeamEnum

# class TicketAssign(BaseModel):
#     assigned_team: TeamEnum
#     engineer_id: Optional[int]



# # ---------- ENUMS ----------
# class StatusEnum(str, Enum):
#     New = "New"
#     Assigned = "Assigned"
#     InProgress = "In Progress"
#     OnHold = "On Hold"
#     Resolved = "Resolved"
#     Closed = "Closed"
#     Reopened = "Reopened"


# class SeverityEnum(str, Enum):
#     Low = "Low"
#     Medium = "Medium"
#     High = "High"


# class PriorityEnum(str, Enum):
#     Low = "Low"
#     Medium = "Medium"
#     High = "High" 




# class TicketCreate(BaseModel):
#     title: str
#     issue_description: Optional[str] = None
#     issue_category_name: str
#     severity: SeverityEnum
#     priority: PriorityEnum
#     preferred_time: str | None = None
#     location: Optional[str] = None


# # from pydantic import BaseModel
# # from datetime import datetime

# class TicketOut(BaseModel):
#     ticket_id: int
#     title: str
#     issue_description: str
#     status: str
#     severity: Optional[str]
#     priority: Optional[str]
#     assigned_team: Optional[str]
#     assigned_to: Optional[int]
#     created_by: int
#     created_at: datetime
#     updated_at: datetime
#     sla_id: Optional[int]
#     sla_start_time: Optional[datetime]
#     sla_due_time: Optional[datetime]
#     location: Optional[str]
#     preferred_time: Optional[str]
#     issue_category: Optional[str] = None

#     @classmethod
#     def from_orm_custom(cls, ticket):
#         """Convert ORM object to schema with category name"""
#         return cls(
#             ticket_id=ticket.ticket_id,
#             title=ticket.title,
#             issue_description=ticket.issue_description,
#             status=ticket.status,
#             severity=ticket.severity,
#             priority=ticket.priority,
#             issue_category=ticket.issue_category.category_name if ticket.issue_category else None,
#             assigned_to=ticket.assigned_to,
#             created_by=ticket.created_by,
#             created_at=ticket.created_at,
#             location=ticket.location
#         )

# class TicketRead(TicketCreate):
#     id: int
#     status: str
#     created_at: datetime

#     model_config = {
#         "from_attributes": True,  # ✅ updated for Pydantic v2
#         "arbitrary_types_allowed": True  # ✅ safety for datetime or other objects
#     }



from datetime import datetime, timedelta
from pydantic import BaseModel
from typing import Optional
from enum import Enum
from app.models.ticket import TeamEnum


# ---------- ENUMS ----------
class StatusEnum(str, Enum):
    New = "New"
    Assigned = "Assigned"
    InProgress = "In Progress"
    OnHold = "On Hold"
    Resolved = "Resolved"
    Closed = "Closed"
    Reopened = "Reopened"


class SeverityEnum(str, Enum):
    Low = "Low"
    Medium = "Medium"
    High = "High"


class PriorityEnum(str, Enum):
    Low = "Low"
    Medium = "Medium"
    High = "High"


# ---------- SCHEMAS ----------
class TicketAssign(BaseModel):
    assigned_team: TeamEnum
    engineer_id: Optional[int]


class TicketCreate(BaseModel):
    title: str
    issue_description: Optional[str] = None
    issue_category_name: str
    severity: SeverityEnum
    priority: PriorityEnum
    preferred_time: Optional[str] = None
    location: Optional[str] = None


class TicketOut(BaseModel):
    ticket_id: int
    title: str
    issue_description: Optional[str]
    status: Optional[str]
    severity: Optional[str]
    priority: Optional[str]
    assigned_team: Optional[str]
    assigned_to: Optional[int]
    created_by: int
    created_at: datetime
    updated_at: Optional[datetime]
    sla_id: Optional[int]
    sla_start_time: Optional[datetime]
    sla_due_time: Optional[datetime]
    location: Optional[str]
    preferred_time: Optional[str]
    issue_category: Optional[str] = None

    model_config = {
    "from_attributes": True
    }


    @classmethod
    def from_orm_custom(cls, ticket):
        """Convert ORM object to schema with category name"""
        return cls(
            ticket_id=ticket.ticket_id,
            title=ticket.title,
            issue_description=ticket.issue_description,
            status=ticket.status.value if hasattr(ticket.status, "value") else ticket.status,
            severity=ticket.severity.value if hasattr(ticket.severity, "value") else ticket.severity,
            priority=ticket.priority.value if hasattr(ticket.priority, "value") else ticket.priority,
            issue_category=getattr(ticket.issue_category, "category_name", None),
            assigned_team=getattr(ticket, "assigned_team", None),
            assigned_to=getattr(ticket, "assigned_to", None),
            created_by=ticket.created_by,
            created_at=ticket.created_at,
            updated_at=getattr(ticket, "updated_at", None),
            sla_id=getattr(ticket, "sla_id", None),
            sla_start_time=getattr(ticket, "sla_start_time", None),
            sla_due_time=getattr(ticket, "sla_due_time", None),
            location=ticket.location,
            preferred_time=ticket.preferred_time,
        )


class TicketRead(TicketCreate):
    id: int
    status: str
    created_at: datetime

    model_config = {
        "from_attributes": True,
        "arbitrary_types_allowed": True,
    }
