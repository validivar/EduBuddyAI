from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from ai import simplify_notes, generate_quiz, explain_gap

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Notes(BaseModel):
    text: str

class Gap(BaseModel):
    concept: str

@app.post("/simplify")
def simplify(notes: Notes):
    return {"summary": simplify_notes(notes.text)}

@app.post("/quiz")
def quiz(notes: Notes):
    quiz_json = generate_quiz(notes.text)
    return {"quiz": json.loads(quiz_json)}

@app.post("/gap")
def gap(gap: Gap):
    return {"explanation": explain_gap(gap.concept)}
