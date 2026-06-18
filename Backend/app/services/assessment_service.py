from app.database.supabase import supabase


# Create Assessment
def create_assessment(user_id, data):
    result = (
        supabase
        .table("assessments")
        .insert({
            "title": data.title,
            "description": data.description,
            "total_marks": data.total_marks,
            "duration": data.duration,
            "created_by": user_id
        })
        .execute()
    )
    return result.data


# Add Question
def add_question(data):
    result = (
        supabase
        .table("assessment_questions")
        .insert(data.dict())
        .execute()
    )
    return result.data


# Get Assessment Questions
def get_questions(assessment_id):
    result = (
        supabase
        .table("assessment_questions")
        .select("*")
        .eq("assessment_id", str(assessment_id))
        .execute()
    )
    return result.data


# ==============================
# Submit Assessment
# ==============================


def submit_assessment(
    student_id,
    data
):


    # Resolve student profile id from user_id
    student_profile = (
        supabase
        .table("students")
        .select("*")
        .eq("user_id", student_id)
        .execute()
    ).data

    if not student_profile or len(student_profile) == 0:
        return {"message": "Student profile not found"}

    student_db_id = student_profile[0]["id"]


    questions = (

        supabase
        .table("assessment_questions")
        .select("*")
        .eq(
            "assessment_id",
            str(data.assessment_id)
        )
        .execute()

    ).data



    score = 0



    for index,question in enumerate(questions):


        if (
            question["correct_answer"]
            ==
            data.answers[index]
        ):

            score += 1



    result = (

        supabase
        .table("assessment_attempts")
        .insert(
            {


            "assessment_id":
            str(data.assessment_id),


            "student_id":
            student_db_id,


            "score":
            score

            }
        )
        .execute()

    )


    return {

        "total_questions":
        len(questions),

        "correct_answers":
        score,

        "percentage":
        (score / len(questions))*100,

        "result":
        result.data

    }

# ==============================
# Student Performance
# ==============================


def student_performance(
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
            "No assessments attempted"

        }



    total = len(results)



    average = (

        sum(
            [
            r["score"]
            for r in results
            ]
        )
        /
        total

    )



    return {

        "total_tests":
        total,


        "average_score":
        average,


        "attempts":
        results

    }