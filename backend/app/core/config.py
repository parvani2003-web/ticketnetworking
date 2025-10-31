from pydantic_settings import BaseSettings
import os

class Settings(BaseSettings):
    DATABASE_URL: str
    JWT_SECRET: str
    JWT_ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    class Config:
        env_file = os.path.join(os.path.dirname(__file__), "..", "..", ".env")
        env_file_encoding = 'utf-8'


# Instantiate settings after class definition
settings = Settings()

# Debug prints to confirm .env loading
print("CWD:", os.getcwd())
print("Looking for .env at:", os.path.join(os.path.dirname(__file__), "..", "..", ".env"))
print("DATABASE_URL (from settings):", settings.DATABASE_URL)
print("JWT_SECRET (from settings):", settings.JWT_SECRET)
