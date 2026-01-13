import mysql.connector

#  Database Connection Setup
def get_connection():
    connection = mysql.connector.connect(
        host="localhost",
        user="root",            
        password="Root@123",  
        database="eventease"      
    )
    return connection


def create_table():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS events (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            location VARCHAR(255),
            date DATE,
            time TIME
        )
    """)

    connection.commit()
    cursor.close()
    connection.close()
    print(" Table 'events' ready.")
