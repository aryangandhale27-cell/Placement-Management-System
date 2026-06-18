from fastapi import APIRouter, Depends


from app.schemas.placement_schema import (
    CompanyCreate,
    JobCreate,
    DriveCreate,
    ApplicationCreate,
    ApplicationUpdate
)


from app.services.placement_service import (
    create_company,
    create_job,
    create_drive,
    get_jobs,
    apply_job,
    update_application,
    placement_statistics
)


from app.utils.auth import get_current_user

from app.utils.permissions import role_required



router = APIRouter(

prefix="/api/v1/placement",

tags=["Placement"]

)



# Create Company

@router.post("/company")
def company(

    data:CompanyCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "recruiter",
        "admin"
        ]
    )(user)


    return create_company(data)





# Create Job

@router.post("/job")
def job(

    data:JobCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "recruiter",
        "admin"
        ]
    )(user)


    return create_job(data)





# Create Drive

@router.post("/drive")
def drive(

    data:DriveCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "admin",
        "recruiter"
        ]
    )(user)


    return create_drive(
        user["id"],
        data
    )





# View Jobs

@router.get("/jobs")
def jobs(

    user=Depends(get_current_user)

):


    return get_jobs()





# Apply Job

@router.post("/apply")
def apply(

    data:ApplicationCreate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "student"
        ]
    )(user)


    return apply_job(
        user["id"],
        data
    )

@router.put("/application/{application_id}")
def update_application_status(

    application_id:str,

    data:ApplicationUpdate,

    user=Depends(get_current_user)

):


    role_required(
        [
        "recruiter",
        "admin"
        ]
    )(user)


    return update_application(

        application_id,

        data

    )

@router.get("/statistics")
def statistics(

    user=Depends(get_current_user)

):


    role_required(
        [
        "admin"
        ]
    )(user)


    return placement_statistics()

@router.get("/my-applications")
def my_applications(

user=Depends(get_current_user)

):


    role_required(
        ["student"]
    )(user)



    result=(

    supabase
    .table("applications")
    .select("*")
    .eq(
        "student_id",
        user["id"]
    )
    .execute()

    )


    return result.data