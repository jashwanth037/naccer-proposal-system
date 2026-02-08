from fastapi import status

def get_token(client):
    client.post("/api/auth/signup", json={
        "email": "test@example.com",
        "password": "TestPassword123",
        "full_name": "Test User"
    })
    
    response = client.post("/api/auth/login", 
        params={"email": "test@example.com", "password": "TestPassword123"}
    )
    return response.json()["access_token"]

def test_create_proposal(client):
    token = get_token(client)
    
    response = client.post("/api/proposals/", json={
        "title": "AI Coal Safety System",
        "description": "A comprehensive system using machine learning to detect safety hazards in coal mines and improve worker protection significantly.",
        "coal_sector_relevance": "Directly addresses safety challenges in coal mining operations.",
        "technical_approach": "Using IoT sensors combined with AI models for real-time hazard detection.",
        "budget": 2000000,
        "duration_months": 24
    }, headers={"Authorization": f"Bearer {token}"})
    
    assert response.status_code == status.HTTP_201_CREATED
    assert response.json()["status"] == "pending"

def test_get_my_proposals(client):
    token = get_token(client)
    
    client.post("/api/proposals/", json={
        "title": "Test Proposal",
        "description": "This is a detailed description of the test proposal meeting minimum requirements.",
        "coal_sector_relevance": "Relevant to coal mining operations and industry challenges.",
        "technical_approach": "Technical approach using modern technologies for coal optimization.",
        "budget": 1500000,
        "duration_months": 12
    }, headers={"Authorization": f"Bearer {token}"})
    
    response = client.get("/api/proposals/my", headers={"Authorization": f"Bearer {token}"})
    
    assert response.status_code == status.HTTP_200_OK
    assert len(response.json()) == 1