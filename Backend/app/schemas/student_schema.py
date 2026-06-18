from pydantic import BaseModel
from typing import List, Optional



class StudentCreate(BaseModel):

    full_name: str

    phone: str

    college: str

    degree: str

    branch: str

    cgpa: float

    graduation_year: int

    skills: List[str]




class StudentUpdate(BaseModel):

    full_name: Optional[str] = None

    phone: Optional[str] = None

    college: Optional[str] = None

    degree: Optional[str] = None

    branch: Optional[str] = None

    cgpa: Optional[float] = None

    graduation_year: Optional[int] = None

    skills: Optional[List[str]] = None