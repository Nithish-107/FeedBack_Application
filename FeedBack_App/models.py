from pydantic import BaseModel

class FeedBack(BaseModel):
    name: str
    email: str
    feedback:str

class Config:
    from_attributes = True
