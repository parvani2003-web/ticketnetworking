
from sqlalchemy import Column, Integer, ForeignKey,String
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class IssueCategory(Base):
    __tablename__ = "issue_categories"
    category_id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(150), unique=True, nullable=False)

    # Relationships
    tickets = relationship("Ticket", back_populates="issue_category")
