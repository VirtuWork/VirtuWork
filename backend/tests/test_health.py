"""Health endpoint integration tests."""

from datetime import datetime

from fastapi.testclient import TestClient


def test_health_check_returns_ok(client: TestClient) -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200

    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "WorkSync Test API"
    assert payload["version"] == "0.1.0-test"
    assert payload["environment"] == "test"
    # Verify timestamp is a valid ISO 8601 datetime string.
    parsed_ts = datetime.fromisoformat(payload["timestamp"])
    assert parsed_ts.tzinfo is not None
