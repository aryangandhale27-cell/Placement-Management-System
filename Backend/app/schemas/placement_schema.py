from pydantic import BaseModel
from typing import List



class CompanyCreate(BaseModel):

    company_name:str
    website:str
    industry:str



class JobCreate(BaseModel):

    company_id:str
    job_title:str
    description:str
    required_skills:List[str]
    salary:str
    location:str



class DriveCreate(BaseModel):

    company_id:str
    drive_title:str
    description:str
    drive_date:str
    eligibility_criteria:str



class ApplicationCreate(BaseModel):

    job_id:str



class ApplicationUpdate(BaseModel):

    status:str

    recruiter_feedback:str