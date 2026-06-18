from pydantic import BaseModel
from datetime import date
from typing import List



class AttendanceCreate(BaseModel):

    student_id: str

    attendance_date: date

    status: str



class AttendanceResponse(BaseModel):

    id: str

    student_id: str

    attendance_date: date

    status: str