
import os

import psycopg
from psycopg import sql
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))

DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = os.getenv("DB_PORT", "5433")
DATABASE_NAME = os.getenv("DB_NAME")


def create_database():
    if not all([DB_USER, DB_PASSWORD, DATABASE_NAME]):
        print("Database configuration is incomplete.")
        return

    try:
        connection = psycopg.connect(
            dbname="postgres",
            user=DB_USER,
            password=DB_PASSWORD,
            host=DB_HOST,
            port=DB_PORT,
            autocommit=True,
        )

        with connection.cursor() as cursor:
            cursor.execute(
                "SELECT 1 FROM pg_database WHERE datname = %s",
                (DATABASE_NAME,)
            )

            if cursor.fetchone():
                print("Database already exists.")
            else:
                cursor.execute(
                    sql.SQL("CREATE DATABASE {}").format(
                        sql.Identifier(DATABASE_NAME)
                    )
                )
                print("Database created successfully!")

        connection.close()

    except Exception as error:
        print("Database creation failed:")
        print(error)


if __name__ == "__main__":
    create_database()
