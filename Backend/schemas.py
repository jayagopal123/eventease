from pydantic import BaseModel

class EventCreate(BaseModel):
    title: str
    description: str
    location: str
    date: str
    time: str

class Event(EventCreate):
    id: int

    class Config:
        orm_mode = True
