from pydantic import BaseModel
from typing import List
from uuid import UUID



class AssessmentCreate(BaseModel):

    title:str

    description:str

    total_marks:int

    duration:int




class QuestionCreate(BaseModel):

    assessment_id: UUID

    question: str

    option_a: str

    option_b: str

    option_c: str

    option_d: str

    correct_answer: str




class SubmitAssessment(BaseModel):

    assessment_id: UUID

    answers: List[str]