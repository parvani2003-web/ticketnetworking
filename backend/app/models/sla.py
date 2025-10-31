from sqlalchemy import Column, Integer, ForeignKey,Enum
from sqlalchemy.orm import relationship
from app.db.base_class import Base
import enum


class SeverityEnum(str, enum.Enum):
    Low = "Low"
    Medium = "Medium"
    High = "High"

class PriorityEnum(str, enum.Enum):
    Low = "Low"
    Medium = "Medium"
    High = "High"


class SLA(Base):
    __tablename__ = "slas"
    sla_id = Column(Integer, primary_key=True, index=True)
    severity = Column(Enum(SeverityEnum), nullable=False)
    priority = Column(Enum(PriorityEnum), nullable=False)
    time_limit_hr = Column(Integer, nullable=False)

    tickets = relationship("Ticket", back_populates="sla")

