from fastapi import APIRouter, Depends

from app.schemas.student_schema import (
    StudentCreate,
    StudentUpdate
)

from app.services.student_service import (
    create_student_profile,
    get_student_profile,
    update_student_profile
)

from app.utils.auth import get_current_user
from app.utils.permissions import role_required


router = APIRouter(
    prefix="/api/v1/students",
    tags=["Student"]
)


# ==============================
# Create Student Profile
# Only Student Role Allowed
# ==============================

@router.post("/profile")
def create_profile(
    student: StudentCreate,
    user=Depends(get_current_user)
):

    # Role checking
    role_required(
        ["student"]
    )(user)


    result = create_student_profile(
        user["id"],
        student
    )


    return {
        "message": "Student profile created successfully",
        "data": result
    }



# ==============================
# Get Student Profile
# Only Student Role Allowed
# ==============================

@router.get("/profile")
def get_profile(
    user=Depends(get_current_user)
):

    # Role checking
    role_required(
        ["student"]
    )(user)


    result = get_student_profile(
        user["id"]
    )


    return {
        "data": result
    }



# ==============================
# Update Student Profile
# Only Student Role Allowed
# ==============================

@router.put("/profile")
def update_profile(
    student: StudentUpdate,
    user=Depends(get_current_user)
):

    # Role checking
    role_required(
        ["student"]
    )(user)


    result = update_student_profile(
        user["id"],
        student
    )


    return {
        "message": "Profile updated successfully",
        "data": result
    }