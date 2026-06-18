from app.database.supabase import supabase
from datetime import datetime



# ==========================
# Schedule Interview
# ==========================


def create_interview(
    user_id,
    data
):


    # Prepare payload and serialize datetimes to ISO format
    payload = data.dict()
    for k, v in payload.items():
        if isinstance(v, datetime):
            payload[k] = v.isoformat()

    result = (
        supabase
        .table("interviews")
        .insert(
            payload
        )
        .execute()
    )


    return result.data



# ==========================
# Add Feedback
# ==========================


def add_feedback(
    user_id,
    data
):


    result = (

        supabase
        .table("interview_feedback")
        .insert(
            {

            "interview_id":
            data.interview_id,


            "given_by":
            user_id,


            "feedback":
            data.feedback,


            "rating":
            data.rating

            }
        )
        .execute()

    )


    return result.data




# ==========================
# Get Interview Details
# ==========================


def get_student_interviews(
    student_id
):


    result = (

        supabase
        .table("applications")
        .select(
        """
        *,
        interviews(*)
        """
        )
        .eq(
            "student_id",
            student_id
        )
        .execute()

    )


    return result.data