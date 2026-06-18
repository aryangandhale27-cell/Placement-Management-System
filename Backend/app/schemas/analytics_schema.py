from pydantic import BaseModel



class DashboardResponse(BaseModel):

    total_students:int

    total_companies:int

    total_jobs:int

    total_placements:int