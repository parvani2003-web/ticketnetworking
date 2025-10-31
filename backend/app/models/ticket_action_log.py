from sqlalchemy import Column, Integer, ForeignKey, Text, Enum, String, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.base_class import Base
from app.models.ticket import StatusEnum

class TicketActionLog(Base):
    __tablename__ = "ticket_action_logs"
    action_id = Column(Integer, primary_key=True, index=True)
    ticket_id = Column(Integer, ForeignKey("tickets.ticket_id"), nullable=False)
    updated_by = Column(Integer, ForeignKey("users.user_id"), nullable=False)
    status = Column(Enum(StatusEnum))
    action_note = Column(Text)
    attachment_url = Column(String(255))
    action_time = Column(DateTime(timezone=True), server_default=func.now())

    ticket = relationship("Ticket", back_populates="actions")
