from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from jose import JWTError
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel

from ..db.session import get_db
from ..models.user import User, UserRoleEnum
from ..schemas.user_schema import UserCreate, UserOut
from ..utils.security import (
    get_password_hash,
    verify_password,
    create_access_token,
    decode_access_token,
)
from ..core.deps import get_current_user


router = APIRouter(prefix="/auth", tags=["auth"])

# ✅ Must be defined BEFORE get_current_user()
# oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


@router.post("/signup", response_model=UserOut)
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
    try:
        existing = db.query(User).filter(User.email == user_in.email).first()
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")

        user = User(
            name=user_in.name,
            email=user_in.email,
            password_hash=get_password_hash(user_in.password),
            role=user_in.role,
            contact_number=user_in.contact_number,
            location=user_in.location,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(subject=str(user.user_id))
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "user_id": user.user_id,
            "role": user.role.value,
            "email": user.email,
        },
    }


# def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
#     try:
#         sub = decode_access_token(token)
#         if not sub:
#             raise HTTPException(status_code=401, detail="Invalid token")

#         user = db.query(User).filter(User.user_id == int(sub)).first()
#         if not user:
#             raise HTTPException(status_code=404, detail="User not found")

#         return user
#     except JWTError:
#         raise HTTPException(status_code=401, detail="Invalid token")
