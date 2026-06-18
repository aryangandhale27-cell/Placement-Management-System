from fastapi import APIRouter, Depends
from uuid import UUID


from app.schemas.assessment_schema import (
    AssessmentCreate,
    QuestionCreate,
    SubmitAssessment
)


from app.services.assessment_service import (
    create_assessment,
    add_question,
    get_questions,
    submit_assessment,
    student_performance
)


from app.utils.auth import get_current_user

from app.utils.permissions import role_required



router = APIRouter(

prefix="/api/v1/assessments",

tags=["Assessments"]

)



@router.post("/")
def create(

    data:AssessmentCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "trainer",
        "admin"
        ]
    )(user)



    return create_assessment(
        user["id"],
        data
    )




@router.post("/questions")
def question(

    data:QuestionCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "trainer",
        "admin"
        ]
    )(user)



    return add_question(data)





@router.get("/{assessment_id}/questions")
def questions(

    assessment_id: UUID,

    user=Depends(get_current_user)

):


    return get_questions(
        assessment_id
    )


@router.post("/submit")
def submit(

    data:SubmitAssessment,

    user=Depends(get_current_user)

):


    role_required(
        [
        "student"
        ]
    )(user)



    return submit_assessment(

        user["id"],

        data

    )


@router.get(
"/performance/{student_id}"
)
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



    return student_performance(
        student_id
    )