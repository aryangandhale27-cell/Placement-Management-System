from fastapi import APIRouter, Depends

from app.utils.auth import get_current_user



router = APIRouter(
    prefix="/test",
    tags=["Testing"]
)




@router.get("/protected")
def protected_route(
    user=Depends(get_current_user)
):


    return {

        "message":
        "You are authenticated",

        "user":
        user

    }