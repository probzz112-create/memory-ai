from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to the Online Hustle Teacher API"}

def test_get_hustles():
    response = client.get("/hustles")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
    assert len(response.json()) > 0

def test_get_hustle_valid():
    response = client.get("/hustles/1")
    assert response.status_code == 200
    assert response.json()["title"] == "Freelancing"

def test_get_hustle_invalid():
    response = client.get("/hustles/999")
    assert response.status_code == 404
