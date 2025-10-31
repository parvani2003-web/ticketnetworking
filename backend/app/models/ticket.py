from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from sqlalchemy import Enum as SQLEnum
from app.db.base_class import Base
from datetime import datetime, timedelta
import enum


# ---------------------------
# ENUMS
# ---------------------------
class TeamEnum(str, enum.Enum):
    FIELD_ENGINEER = "Field Engineer"
    NOC = "NOC"
    L1_SUPPORT = "L1 Support"
    L2_SUPPORT = "L2 Support"


class StatusEnum(str, enum.Enum):
    New = "New"
    Assigned = "Assigned"
    InProgress = "In Progress"
    OnHold = "On Hold"
    Resolved = "Resolved"
    Closed = "Closed"
    Reopened = "Reopened"


class PriorityEnum(str, enum.Enum):
    Low = "Low"
    Medium = "Medium"
    High = "High"


class SeverityEnum(str, enum.Enum):
    Low = "Low"
    Medium = "Medium"
    High = "High"
    Critical = "Critical"


# ---------------------------
# TICKET MODEL
# ---------------------------
class Ticket(Base):
    __tablename__ = "tickets"

    ticket_id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    issue_description = Column(Text, nullable=True)
    status = Column(SQLEnum(StatusEnum), default=StatusEnum.New)
    severity = Column(SQLEnum(SeverityEnum), default=SeverityEnum.Low)
    priority = Column(SQLEnum(PriorityEnum), default=PriorityEnum.Medium)
    preferred_time = Column(String(50), nullable=True)
    location = Column(String(255), nullable=True)

    issue_category_id = Column(Integer, ForeignKey("issue_categories.category_id"), nullable=True)
    sla_id = Column(Integer, ForeignKey("slas.sla_id"), nullable=True)
    assigned_to = Column(Integer, ForeignKey("users.user_id"), nullable=True)
    created_by = Column(Integer, ForeignKey("users.user_id"), nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())

    assigned_team = Column(SQLEnum(TeamEnum), nullable=True)
    sla_start_time = Column(DateTime, nullable=True)
    sla_due_time = Column(DateTime, nullable=True)

    # ---------------------------
    # RELATIONSHIPS
    # ---------------------------
    issue_category = relationship("IssueCategory", back_populates="tickets")
    sla = relationship("SLA", back_populates="tickets")
    creator = relationship("User", foreign_keys=[created_by], back_populates="tickets_created")
    assignee = relationship("User", foreign_keys=[assigned_to], back_populates="tickets_assigned")
    assignments = relationship("Assignment", back_populates="ticket", cascade="all, delete-orphan")
    actions = relationship("TicketActionLog", back_populates="ticket", cascade="all, delete-orphan")
    feedback = relationship("Feedback", back_populates="ticket", uselist=False, cascade="all, delete-orphan")
