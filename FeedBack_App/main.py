from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from models import FeedBack
from database import session, engine
import database_models
from sqlalchemy.orm import Session

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

database_models.Base.metadata.create_all(bind=engine)

def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()

@app.post("/feedback")
def add_feedback(feedback: FeedBack, db: Session = Depends(get_db)):
    new_feedback = database_models.FeedBack(
        name=feedback.name,
        email=feedback.email,
        feedback=feedback.feedback
    )
    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)
    return {"message": "✅ Feedback submitted successfully!"}


@app.get("/feedbacks")
def get_all_feedbacks(db: Session = Depends(get_db)):
    feedbacks = db.query(database_models.FeedBack).all()
    return feedbacks
