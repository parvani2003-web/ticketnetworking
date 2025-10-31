from faker import Faker
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.user import User, RoleEnum
from ..models.ticket import Ticket, SeverityEnum, PriorityEnum
from ..utils.security import get_password_hash
import random

fake = Faker()

def seed(db: Session, users_count: int = 10, tickets_count: int = 20):
    # create users
    roles = [RoleEnum.customer, RoleEnum.agent, RoleEnum.engineer, RoleEnum.manager]
    created_users = []
    for i in range(users_count):
        role = random.choice(roles)
        u = User(
            name=fake.name(),
            email=f"seed{i}_{fake.email()}",
            password_hash=get_password_hash("password123"),
            role=role,
            contact_number=fake.phone_number(),
            location=fake.city()
        )
        db.add(u)
        created_users.append(u)
    db.commit()

    # refresh to get ids
    for u in created_users:
        db.refresh(u)

    # create tickets
    customers = [u for u in created_users if u.role == RoleEnum.customer]
    if not customers:
        customers = created_users[:2]
    for i in range(tickets_count):
        created_by = random.choice(customers).user_id
        assigned_to = None
        if random.random() > 0.5:
            # maybe assign to an engineer
            engineers = [u for u in created_users if u.role == RoleEnum.engineer]
            if engineers:
                assigned_to = random.choice(engineers).user_id

        t = Ticket(
            title=fake.sentence(nb_words=6),
            issue_description=fake.paragraph(nb_sentences=2),
            issue_category=random.choice(["Connectivity", "ONT Issue", "Speed Issue", "Hardware Replacement"]),
            severity=random.choice(list(SeverityEnum)),
            priority=random.choice(list(PriorityEnum)),
            sla_hours=random.choice([4, 8, 12, 24]),
            assigned_to=assigned_to,
            created_by=created_by
        )
        db.add(t)

    db.commit()
