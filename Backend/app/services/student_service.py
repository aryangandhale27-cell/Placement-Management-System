from app.database.supabase import supabase



def create_student_profile(
    user_id,
    data
):


    response = (
        supabase
        .table("students")
        .insert(
            {
                "user_id":user_id,

                "full_name":data.full_name,

                "phone":data.phone,

                "college":data.college,

                "degree":data.degree,

                "branch":data.branch,

                "cgpa":data.cgpa,

                "graduation_year":data.graduation_year,

                "skills":data.skills
            }
        )
        .execute()
    )


    return response.data




def get_student_profile(user_id):


    response = (

        supabase

        .table("students")

        .select("*")

        .eq(
            "user_id",
            user_id
        )

        .execute()

    )


    return response.data




def update_student_profile(
    user_id,
    data
):


    update_data = (
        data.dict(
            exclude_none=True
        )
    )


    response = (

        supabase

        .table("students")

        .update(
            update_data
        )

        .eq(
            "user_id",
            user_id
        )

        .execute()

    )


    return response.data