from app.db.session import SessionLocal, Base, engine
# import models so tables are registered (if not already)
from app.models import user as user_model
from app.models import ticket as ticket_model
from app.models import issue_category as ic_model
from app.models import sla as sla_model
from app.models import assignment as assignment_model
from app.models import ticket_action_log as tal_model
from app.models import feedback as feedback_model

# create tables (only creates missing)
Base.metadata.create_all(bind=engine)

from app.utils.seed_data import seed

if __name__ == "__main__":
    db = SessionLocal()
    seed(db)
    db.close()
