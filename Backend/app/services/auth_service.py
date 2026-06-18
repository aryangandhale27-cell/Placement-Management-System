from app.database.supabase import supabase, supabase_admin

from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token
)



def register_user(data):
    role = data.role.lower()


    hashed_password = hash_password(
        data.password
    )


    response = (
        supabase_admin
        .table("users")
        .insert(
            {
                "email":data.email,
                "password":hashed_password,
                "role":role,
                "full_name":data.full_name
            }
        )
        .execute()
    )

    if not response.data:
        return response.data

    user = response.data[0]
    user_id = user["id"]

    if role == "student":
        (
            supabase_admin
            .table("students")
            .insert(
                {
                    "user_id":user_id,
                    "full_name":data.full_name,
                    "phone":"",
                    "college":"",
                    "degree":"",
                    "branch":"",
                    "cgpa":0,
                    "graduation_year":0,
                    "skills":[],
                    "usn":data.profile_detail or ""
                }
            )
            .execute()
        )

    if role == "recruiter":
        (
            supabase_admin
            .table("companies")
            .insert(
                {
                    "company_name":data.profile_detail or data.full_name,
                    "website":"",
                    "industry":""
                }
            )
            .execute()
        )


    return response.data





def login_user(data):


    response = (
        supabase_admin
        .table("users")
        .select("*")
        .eq(
            "email",
            data.email
        )
        .execute()
    )


    if not response.data:

        return None



    user = response.data[0]



    password_match = verify_password(
        data.password,
        user["password"]
    )



    if not password_match:

        return None



    token = create_access_token(
        {
            "id":user["id"],
            "email":user["email"],
            "role":user["role"],
            "name":user.get("full_name") or user["email"].split("@")[0]
        }
    )



    return token
