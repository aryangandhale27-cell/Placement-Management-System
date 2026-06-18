from pydantic import BaseModel
from datetime import datetime



class InterviewCreate(BaseModel):

    application_id:str

    round_name:str

    interview_date:datetime

    interviewer_name:str




class FeedbackCreate(BaseModel):

    interview_id:str

    feedback:str

    rating:int