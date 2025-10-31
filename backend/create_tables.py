import os
from app.db.session import Base, engine

# Import all your models here so SQLAlchemy knows about them
from app.models.user import User
from app.models.ticket import Ticket
from app.models.issue_category import IssueCategory
from app.models.sla import SLA
from app.models.assignment import Assignment
from app.models.ticket_action_log import TicketActionLog
from app.models.feedback import Feedback

def create_all_tables():
    print("CWD:", os.getcwd())
    print("Creating all tables in database...")
    Base.metadata.create_all(engine)
    print("All tables created successfully!")

if __name__ == "__main__":
    create_all_tables()

