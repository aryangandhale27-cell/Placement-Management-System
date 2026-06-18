from app.database.supabase import supabase



# ==================================
# Admin Dashboard Statistics
# ==================================


def admin_dashboard():



    students = (

        supabase
        .table("students")
        .select("*")
        .execute()

    ).data



    companies = (

        supabase
        .table("companies")
        .select("*")
        .execute()

    ).data



    jobs = (

        supabase
        .table("jobs")
        .select("*")
        .execute()

    ).data



    applications = (

        supabase
        .table("applications")
        .select("*")
        .execute()

    ).data



    placed = len(
        [
            a for a in applications
            if a["status"]=="selected"
        ]
    )



    return {


        "total_students":
        len(students),


        "total_companies":
        len(companies),


        "total_jobs":
        len(jobs),


        "total_applications":
        len(applications),


        "total_placements":
        placed

    }





# ==================================
# Attendance Analytics
# ==================================


def attendance_report(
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



    total=len(records)



    present=len(
        [
        r for r in records
        if r["status"]=="present"
        ]
    )



    percentage = (

        present/total*100

        if total>0

        else 0

    )



    return {


        "total_classes":
        total,


        "present":
        present,


        "absent":
        total-present,


        "percentage":
        round(
            percentage,
            2
        )

    }





# ==================================
# Performance Analytics
# ==================================


def performance_report(
    student_id
):


    results = (

        supabase
        .table("assessment_attempts")
        .select("*")
        .eq(
            "student_id",
            student_id
        )
        .execute()

    ).data



    if len(results)==0:

        return {

        "message":
        "No data"

        }



    average=(

        sum(
            [
            r["score"]
            for r in results
            ]
        )

        /

        len(results)

    )



    return {


        "tests_attempted":
        len(results),


        "average_score":
        average


    }