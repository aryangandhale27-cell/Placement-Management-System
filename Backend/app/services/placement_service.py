from app.database.supabase import supabase



# ==========================
# Create Company
# ==========================


def create_company(
    data
):

    result = (

        supabase
        .table("companies")
        .insert(
            data.dict()
        )
        .execute()

    )

    return result.data




# ==========================
# Create Job
# ==========================


def create_job(
    data
):


    result = (

        supabase
        .table("jobs")
        .insert(
            data.dict()
        )
        .execute()

    )


    return result.data





# ==========================
# Create Drive
# ==========================


def create_drive(
    user_id,
    data
):


    result = (

        supabase
        .table("placement_drives")
        .insert(
            {

            **data.dict(),

            "created_by":
            user_id

            }
        )
        .execute()

    )


    return result.data





# ==========================
# Get Jobs
# ==========================


def get_jobs():


    result = (

        supabase
        .table("jobs")
        .select("*")
        .execute()

    )


    return result.data





# ==========================
# Apply Job
# ==========================


def apply_job(
    student_id,
    data
):


    result = (

        supabase
        .table("applications")
        .insert(
            {

            "job_id":
            data.job_id,


            "student_id":
            student_id,


            "status":
            "applied"

            }
        )
        .execute()

    )


    return result.data


# ==========================
# Update Application Status
# ==========================


def update_application(
    application_id,
    data
):


    result = (

        supabase
        .table("applications")
        .update(
            {

            "status":
            data.status,


            "recruiter_feedback":
            data.recruiter_feedback

            }
        )
        .eq(
            "id",
            application_id
        )
        .execute()

    )


    return result.data

# ==========================
# Placement Statistics
# ==========================


def placement_statistics():


    applications = (

        supabase
        .table("applications")
        .select("*")
        .execute()

    ).data



    total = len(applications)


    placed = len(
        [
        a for a in applications
        if a["status"]=="selected"
        ]
    )


    rejected = len(
        [
        a for a in applications
        if a["status"]=="rejected"
        ]
    )


    return {

        "total_applications":
        total,


        "selected":
        placed,


        "rejected":
        rejected,


        "placement_percentage":
        (
        placed/total*100
        if total>0
        else 0
        )

    }