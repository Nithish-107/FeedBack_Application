from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


db_url="mysql+mysqlconnector://root:Nithish%40%237890@localhost:3306/feedback_db"
engine=create_engine(db_url)
session = sessionmaker(autocommit=False, autoflush=False, bind=engine)
