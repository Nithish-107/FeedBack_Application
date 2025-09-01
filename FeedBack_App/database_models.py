from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column, Integer, String

Base=declarative_base()

class FeedBack(Base):
     __tablename__="feedbacks"

     id = Column(Integer, primary_key=True,index=True,autoincrement=True)
     name = Column(String(50))
     email = Column(String(100), unique=True, index=True)
     feedback = Column(String(255))
