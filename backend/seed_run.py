from app.db.session import SessionLocal
from app.utils.faker_seed import seed

def run():
    db = SessionLocal()
    seed(db, users_count=12, tickets_count=30)
    print("Seeding done.")

if __name__ == "__main__":
    run()
