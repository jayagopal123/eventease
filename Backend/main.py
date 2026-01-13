from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import database
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI()

#  Allow CORS for frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#  Run table creation when server starts
database.create_table()

#  Schema
class Event(BaseModel):
    title: str
    description: str
    location: str
    date: str
    time: str


#  Get all events
@app.get("/events")
def get_all_events():
    try:
        conn = database.get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, title, description, location, date, time FROM events ORDER BY id ASC")
        events = cursor.fetchall()

        current_date = datetime.now().date()
        for e in events:
            try:
                event_date = datetime.strptime(str(e["date"]), "%Y-%m-%d").date()
                e["status"] = "completed" if event_date < current_date else "upcoming"
            except Exception:
                e["status"] = "unknown"
        return events

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()


#  Get total event count
@app.get("/events/count")
def get_events_count():
    try:
        conn = database.get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM events")
        count = cursor.fetchone()[0]
        return {"count": count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()


#  Get latest 3 events
@app.get("/latest-events")
def get_latest_events():
    try:
        conn = database.get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT id, title, description, location, date, time
            FROM events
            ORDER BY id DESC
            LIMIT 3
        """)
        events = cursor.fetchall()

        current_date = datetime.now().date()
        formatted_events = []

        def format_time_string(time_value):
            """Ensure readable HH:MM time"""
            if isinstance(time_value, (int, float)) or str(time_value).isdigit():
                total_seconds = int(time_value)
                hours = total_seconds // 3600
                minutes = (total_seconds % 3600) // 60
                return f"{hours:02d}:{minutes:02d}"
            return str(time_value)

        for event in events:
            # Convert date safely
            event_date = (
                event["date"].strftime("%Y-%m-%d")
                if not isinstance(event["date"], str)
                else event["date"]
            )

            status = "completed" if datetime.strptime(event_date, "%Y-%m-%d").date() < current_date else "upcoming"

            formatted_event = {
                "id": event["id"],
                "title": event["title"],
                "description": event["description"],
                "location": event["location"],
                "date": datetime.strptime(event_date, "%Y-%m-%d").strftime("%b %d, %Y"),
                "time": format_time_string(event["time"]),
                "status": status,
            }
            formatted_events.append(formatted_event)

        formatted_events.reverse()  # optional (newest last)
        return {"events": formatted_events}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        cursor.close()
        conn.close()


#  Add new event
@app.post("/events")
def add_event(event: Event):
    try:
        conn = database.get_connection()
        cursor = conn.cursor()

        query = """
            INSERT INTO events (title, description, location, date, time)
            VALUES (%s, %s, %s, %s, %s)
        """
        values = (event.title, event.description, event.location, event.date, event.time)
        cursor.execute(query, values)
        conn.commit()

        event_id = cursor.lastrowid

        return {
            "id": event_id,
            "title": event.title,
            "description": event.description,
            "location": event.location,
            "date": event.date,
            "time": event.time,
            "message": " Event added successfully!"
        }
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()


#  Delete event
@app.delete("/events/{event_id}")
def delete_event(event_id: int):
    try:
        conn = database.get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM events WHERE id = %s", (event_id,))
        conn.commit()
        return {"message": "Event deleted successfully"}
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()
