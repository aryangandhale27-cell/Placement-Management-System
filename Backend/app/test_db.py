from app.database.supabase import supabase


def test_connection():

    response = (
        supabase
        .table("users")
        .select("*")
        .execute()
    )


    print(response.data)



test_connection()