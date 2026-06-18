from fastapi import APIRouter, Depends


from app.schemas.attendance_schema import (
    AttendanceCreate
)


from app.services.attendance_service import (
    mark_attendance,
    get_student_attendance,
    attendance_percentage
)


from app.utils.auth import get_current_user

from app.utils.permissions import role_required



router = APIRouter(

    prefix="/attendance",

    tags=["Attendance"]

)



# ==============================
# Trainer Mark Attendance
# ==============================


@router.post("/")
def create_attendance(

    attendance:AttendanceCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
            "trainer",
            "admin"
        ]
    )(user)



    return mark_attendance(
        user["id"],
        attendance
    )



# ==============================
# Student View Attendance
# ==============================


@router.get("/{student_id}")
def view_attendance(

    student_id:str,

    user=Depends(get_current_user)

):


    role_required(
        [
            "student",
            "trainer",
            "admin"
        ]
    )(user)



    return get_student_attendance(
        student_id
    )



# ==============================
# Attendance Percentage
# ==============================


@router.get("/{student_id}/percentage")
def percentage(

    student_id:str,

    user=Depends(get_current_user)

):


    role_required(
        [
            "student",
            "trainer",
            "admin"
        ]
    )(user)



    return attendance_percentage(
        student_id
    )