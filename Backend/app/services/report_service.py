import pandas as pd

from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    Paragraph
)

from reportlab.lib.styles import getSampleStyleSheet

from fastapi.responses import FileResponse


from app.database.supabase import supabase




# ==================================
# Fetch Student Report Data
# ==================================


def student_report_data():


    students = (

        supabase
        .table("students")
        .select("*")
        .execute()

    ).data


    return students




# ==================================
# Generate Excel
# ==================================


def generate_excel_report():


    data = student_report_data()


    df = pd.DataFrame(data)


    file_path = (
        "student_report.xlsx"
    )


    df.to_excel(
        file_path,
        index=False
    )


    return file_path




# ==================================
# Generate PDF
# ==================================


def generate_pdf_report():


    data = student_report_data()



    file_path = (
        "student_report.pdf"
    )


    pdf = SimpleDocTemplate(
        file_path
    )


    styles = getSampleStyleSheet()


    elements=[]



    elements.append(

        Paragraph(
            "Student Placement Report",
            styles["Title"]
        )

    )


    table_data=[

        [
        "Name",
        "College",
        "CGPA"
        ]

    ]



    for student in data:


        table_data.append(

            [

            student["full_name"],

            student["college"],

            student["cgpa"]

            ]

        )



    table = Table(
        table_data
    )


    elements.append(
        table
    )


    pdf.build(
        elements
    )


    return file_path