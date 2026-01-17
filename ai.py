import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def simplify_notes(text: str):
    prompt = f"""
    Simplify the following study notes into clear bullet points for a student:

    {text}
    """
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content


def generate_quiz(text: str):
    prompt = f"""
    Create 5 multiple-choice quiz questions from the text below.
    Return JSON only in this format:
    [
      {{
        "question": "",
        "options": ["A", "B", "C", "D"],
        "answer": "A"
      }}
    ]

    TEXT:
    {text}
    """
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content


def explain_gap(concept: str):
    prompt = f"""
    Explain this concept again in very simple terms for a struggling student:

    {concept}
    """
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
