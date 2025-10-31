from config import settings

print("DATABASE_URL:", settings.DATABASE_URL)
print("JWT_SECRET:", settings.JWT_SECRET)
print("JWT_ALGORITHM:", settings.JWT_ALGORITHM)
print("ACCESS_TOKEN_EXPIRE_MINUTES:", settings.ACCESS_TOKEN_EXPIRE_MINUTES)