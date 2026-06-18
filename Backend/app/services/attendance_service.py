from app.database.supabase import supabase



# ==============================
# Mark Attendance
# ==============================


def mark_attendance(
    trainer_id,
    data
):


    response = (

        supabase
        .table("attendance")
        .insert(
            {

                "student_id":
                data.student_id,

                "attendance_date":
                data.attendance_date.isoformat(),

                "status":
                data.status,

                "created_by":
                trainer_id

            }
        )
        .execute()

    )


    return response.data



# ==============================
# Student Attendance
# ==============================


def get_student_attendance(
    student_id
):


    response = (

        supabase
        .table("attendance")
        .select("*")
        .eq(
            "student_id",
            student_id
        )
        .execute()

    )


    return response.data



# ==============================
# Attendance Percentage
# ==============================


def attendance_percentage(
    student_id
):


    records = (

        supabase
        .table("attendance")
        .select("*")
        .eq(
            "student_id",
            student_id
        )
        .execute()

    ).data



    if len(records)==0:

        return {
            "percentage":0
        }



    total = len(records)



    present = len(
        [
            r for r in records
            if r["status"]=="present"
        ]
    )


    percentage = (
        present / total
    ) * 100



    return {

        "total_classes":
        total,


        "present":
        present,


        "percentage":
        round(
            percentage,
            2
        )

    }