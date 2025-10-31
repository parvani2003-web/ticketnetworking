from sqlalchemy import Column, Integer, ForeignKey, Text, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class Feedback(Base):
    __tablename__ = "feedbacks"
    feedback_id = Column(Integer, primary_key=True, index=True)
    ticket_id = Column(Integer, ForeignKey("tickets.ticket_id"), nullable=False)
    rating = Column(Integer)
    comment = Column(Text)
    feedback_time = Column(DateTime(timezone=True), server_default=func.now())

    ticket = relationship("Ticket", back_populates="feedback")

