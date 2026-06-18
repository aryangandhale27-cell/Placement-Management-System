from fastapi import APIRouter, Depends


from app.utils.auth import get_current_user

from app.utils.permissions import role_required



router = APIRouter(
    prefix="/api/v1/roles",
    tags=["Role Management"]
)



@router.get("/admin")
def admin_api(

    user=Depends(get_current_user)

):

    role_required(
        ["admin"]
    )(user)



    return {

        "message":
        "Welcome Admin"

    }





@router.get("/trainer")
def trainer_api(

    user=Depends(get_current_user)

):

    role_required(
        ["trainer","admin"]
    )(user)



    return {

        "message":
        "Welcome Trainer"

    }





@router.get("/student")
def student_api(

    user=Depends(get_current_user)

):

    role_required(
        ["student"]
    )(user)



    return {

        "message":
        "Welcome Student"

    }





@router.get("/recruiter")
def recruiter_api(

    user=Depends(get_current_user)

):

    role_required(
        ["recruiter"]
    )(user)



    return {

        "message":
        "Welcome Recruiter"

    }