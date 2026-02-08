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

def test_evaluate_proposal(client):
    token = get_token(client)
    
    proposal_response = client.post("/api/proposals/", json={
        "title": "Revolutionary Coal Technology",
        "description": "A novel approach to coal extraction using advanced robotics and automation.",
        "coal_sector_relevance": "Addresses efficiency challenges in coal mining.",
        "technical_approach": "Using advanced robotics for autonomous coal extraction.",
        "budget": 5000000,
        "duration_months": 30
    }, headers={"Authorization": f"Bearer {token}"})
    
    proposal_id = proposal_response.json()["id"]
    
    response = client.post(f"/api/evaluations/{proposal_id}/evaluate", 
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert "final_score" in data
    assert 0 <= data["final_score"] <= 100
    assert data["recommendation"] in ["PASS", "REVIEW", "FAIL"]