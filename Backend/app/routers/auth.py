from fastapi import APIRouter, HTTPException


from app.schemas.auth_schema import (
    RegisterRequest,
    LoginRequest
)


from app.services.auth_service import (
    register_user,
    login_user
)



router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)




@router.post("/register")
def register(
    user:RegisterRequest
):


    result = register_user(user)


    return {

        "message":
        "User registered successfully",

        "data":
        result

    }




@router.post("/login")
def login(
    user:LoginRequest
):


    token = login_user(user)



    if not token:

        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )



    return {

        "access_token":token,

        "token_type":"bearer"

    }