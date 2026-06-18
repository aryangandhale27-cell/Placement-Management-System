from pydantic import BaseModel, EmailStr
from typing import Optional



class RegisterRequest(BaseModel):

    email: EmailStr

    password: str

    role: str

    full_name: str

    profile_detail: Optional[str] = None



class LoginRequest(BaseModel):

    email: EmailStr

    password: str



class TokenResponse(BaseModel):

    access_token: str

    token_type: str
