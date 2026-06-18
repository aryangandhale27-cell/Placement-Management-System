from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta
import bcrypt

from app.config.settings import settings


pwd_context = CryptContext(
    schemes=["argon2"],
    deprecated="auto"
)


def hash_password(password: str):
    """Hash password using Argon2 for new users."""
    return pwd_context.hash(password)


def _is_bcrypt_hash(hashed: str) -> bool:
    return isinstance(hashed, str) and hashed.startswith(("$2a$", "$2b$", "$2y$", "$2$"))


def verify_password(plain_password, hashed_password):
    """Verify password using Argon2 for new hashes and bcrypt for legacy hashes."""
    if _is_bcrypt_hash(hashed_password):
        return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))

    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(data: dict):
    """Create a JWT access token with expiration using settings."""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt