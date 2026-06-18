from app.database.supabase import supabase



def create_notification(
    data
):


    result = (

        supabase
        .table("notifications")
        .insert(
            data.dict()
        )
        .execute()

    )


    return result.data




def get_notifications(
    user_id
):


    result = (

        supabase
        .table("notifications")
        .select("*")
        .eq(
            "user_id",
            user_id
        )
        .execute()

    )


    return result.data




def mark_read(
    notification_id
):


    result = (

        supabase
        .table("notifications")
        .update(
            {
            "is_read":True
            }
        )
        .eq(
            "id",
            notification_id
        )
        .execute()

    )


    return result.data