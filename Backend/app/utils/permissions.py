from fastapi import HTTPException



def role_required(allowed_roles:list):

    def checker(user):

        user_role = user.get("role")


        if user_role not in allowed_roles:

            raise HTTPException(
                status_code=403,
                detail="Access denied"
            )


        return user


    return checker