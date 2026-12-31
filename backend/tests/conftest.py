"""Shared Pytest fixtures for WorkSync backend tests."""

import pytest
from app.core.config import Settings
from app.main import create_app
from fastapi.testclient import TestClient


@pytest.fixture
def test_settings() -> Settings:
    """Return isolated test Settings instance."""
    return Settings(
        app_name="WorkSync Test API",
        app_version="0.1.0-test",
        app_env="test",
        debug=True,
        log_level="WARNING",
        secret_key="test-secret-key-at-least-16-chars",
        cors_origins=["http://localhost:5173"],
    )


@pytest.fixture
def client(test_settings: Settings) -> TestClient:
    """Return FastAPI TestClient booted with test settings."""
    app = create_app(settings=test_settings)
    with TestClient(app, raise_server_exceptions=False) as test_client:
        yield test_client
