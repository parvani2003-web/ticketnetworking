from app.db.base_class import Base

# Import all your models here so SQLAlchemy registers them
import app.models.user
import app.models.ticket
import app.models.issue_category
import app.models.assignment
import app.models.sla
import app.models.ticket_action_log
import app.models.feedback

# Now check the tables
print(Base.metadata.tables.keys())

