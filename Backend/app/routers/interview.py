from fastapi import APIRouter, Depends


from app.schemas.interview_schema import (
    InterviewCreate,
    FeedbackCreate
)


from app.services.interview_service import (
    create_interview,
    add_feedback,
    get_student_interviews
)


from app.utils.auth import get_current_user

from app.utils.permissions import role_required



router = APIRouter(

prefix="/api/v1/interviews",

tags=["Interviews"]

)



# Schedule Interview


@router.post("/")
def schedule(

    data:InterviewCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "recruiter",
        "admin"
        ]
    )(user)



    return create_interview(
        user["id"],
        data
    )





# Add Feedback


@router.post("/feedback")
def feedback(

    data:FeedbackCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "recruiter",
        "trainer",
        "admin"
        ]
    )(user)



    return add_feedback(

        user["id"],

        data

    )





# Student Interview History


@router.get("/student/{student_id}")
def student_interviews(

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



    return get_student_interviews(
        student_id
    )