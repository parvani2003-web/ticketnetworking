from sqlalchemy import Column, Integer, String, Enum, ForeignKey,DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.base_class import Base
import enum

class UserRoleEnum(str, enum.Enum):
    customer = "customer"
    agent = "agent"
    engineer = "engineer"
    manager = "manager"

class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(Enum(UserRoleEnum), nullable=False)
    contact_number = Column(String(50), nullable=True)
    location = Column(String(255), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    created_by = Column(Integer, ForeignKey("users.user_id"), nullable=True)

    # Relationships
    assignments_given = relationship(
        "Assignment",
        back_populates="assigned_by_user",
        foreign_keys="Assignment.assigned_by"
    )
    assignments_received = relationship(
        "Assignment",
        back_populates="assigned_to_user",
        foreign_keys="Assignment.assigned_to"
    )
    tickets_created = relationship("Ticket", back_populates="creator", foreign_keys='Ticket.created_by')
    tickets_assigned = relationship("Ticket", back_populates="assignee", foreign_keys='Ticket.assigned_to')
    


