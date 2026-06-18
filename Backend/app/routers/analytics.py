from fastapi import APIRouter, Depends



from app.services.analytics_service import (

    admin_dashboard,

    attendance_report,

    performance_report

)



from app.utils.auth import get_current_user

from app.utils.permissions import role_required




router = APIRouter(

prefix="/api/v1/analytics",

tags=["Analytics"]

)





# =========================
# Admin Dashboard
# =========================


@router.get("/dashboard")
def dashboard(

user=Depends(get_current_user)

):


    role_required(
        [
        "admin"
        ]
    )(user)



    return admin_dashboard()





# =========================
# Attendance Report
# =========================


@router.get("/attendance/{student_id}")
def attendance(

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



    return attendance_report(
        student_id
    )





# =========================
# Performance Report
# =========================


@router.get("/performance/{student_id}")
def performance(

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



    return performance_report(
        student_id
    )