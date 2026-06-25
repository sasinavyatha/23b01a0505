const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzYXNpYW5kZTlAZ21haWwuY29tIiwiZXhwIjoxNzgyMzgyNDU4LCJpYXQiOjE3ODIzODE1NTgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhY2JlMWIwNS1kMmYzLTQ4MDgtYjM3Mi02YzVkMjkyZDBiYmMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbmRlIHNhc2kgbmF2eWF0aGEiLCJzdWIiOiI0YTVjZDQwOS0yNmIxLTQzYjQtYTQyMS01MDcwZWVhZmQ5MjMifSwiZW1haWwiOiJzYXNpYW5kZTlAZ21haWwuY29tIiwibmFtZSI6ImFuZGUgc2FzaSBuYXZ5YXRoYSIsInJvbGxObyI6IjIzYjAxYTA1MDUiLCJhY2Nlc3NDb2RlIjoiYWhYanZwIiwiY2xpZW50SUQiOiI0YTVjZDQwOS0yNmIxLTQzYjQtYTQyMS01MDcwZWVhZmQ5MjMiLCJjbGllbnRTZWNyZXQiOiJqU1FDSHVKZ3FtUFNBRm5uIn0.t1PkVfhNdnzO3gnDIOOKV_-NgcCr-3Li7EwGf1bZRaY";

export async function getNotifications() {
    const response = await fetch(
        "http://4.224.186.213/evaluation-service/notifications",
        {
            headers: {
                Authorization: `Bearer ${TOKEN}`,
            },
        }
    );

    const data = await response.json();
    return data.notifications;
}