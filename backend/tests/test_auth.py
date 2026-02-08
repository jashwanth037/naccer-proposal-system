from fastapi import status

def test_signup_success(client):
    response = client.post("/api/auth/signup", json={
        "email": "test@iit.ac.in",
        "password": "TestPassword123",
        "full_name": "Test Researcher",
        "institution": "IIT Delhi"
    })
    assert response.status_code == status.HTTP_201_CREATED
    assert response.json()["email"] == "test@iit.ac.in"

def test_signup_duplicate_email(client):
    client.post("/api/auth/signup", json={
        "email": "test@example.com",
        "password": "TestPassword123",
        "full_name": "Test User"
    })
    
    response = client.post("/api/auth/signup", json={
        "email": "test@example.com",
        "password": "TestPassword123",
        "full_name": "Another User"
    })
    
    assert response.status_code == status.HTTP_400_BAD_REQUEST

def test_login_success(client):
    client.post("/api/auth/signup", json={
        "email": "test@example.com",
        "password": "TestPassword123",
        "full_name": "Test User"
    })
    
    response = client.post("/api/auth/login", 
        params={"email": "test@example.com", "password": "TestPassword123"}
    )
    
    assert response.status_code == status.HTTP_200_OK
    assert "access_token" in response.json()

def test_login_invalid_password(client):
    client.post("/api/auth/signup", json={
        "email": "test@example.com",
        "password": "TestPassword123",
        "full_name": "Test User"
    })
    
    response = client.post("/api/auth/login", 
        params={"email": "test@example.com", "password": "WrongPassword123"}
    )
    
    assert response.status_code == status.HTTP_401_UNAUTHORIZED