# from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.user import User
from ..utils.security import decode_access_token
from fastapi import Depends
from fastapi import Depends, HTTPException, status


# ✅ Make sure this matches your route
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    username_or_id = decode_access_token(token)
    if username_or_id is None:
        raise credentials_exception

    # Note: `decode_access_token` returns `sub` → which in your create_access_token is user_id as str
    user = db.query(User).filter(User.user_id == int(username_or_id)).first()
    if user is None:
        raise credentials_exception

    return user
