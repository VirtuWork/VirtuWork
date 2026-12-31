"""Unified exception handler envelope tests."""

from app.core.config import Settings
from app.core.exceptions import AppError
from app.main import create_app
from fastapi import HTTPException, status
from fastapi.testclient import TestClient


def test_error_envelope_for_app_http_validation_and_unhandled_errors() -> None:
    app = create_app(
        settings=Settings(
            app_env="test",
            log_level="CRITICAL",
            secret_key="test-secret-key-at-least-16-chars",
        )
    )

    @app.get("/_test/app-error")
    def trigger_app_error() -> None:
        raise AppError(
            code="SAMPLE_DOMAIN_ERROR",
            message="Sample failure",
            status_code=status.HTTP_409_CONFLICT,
            details={"field": "name"},
        )

    @app.get("/_test/http-error")
    def trigger_http_error() -> None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Item missing")

    @app.get("/_test/validation/{item_id}")
    def trigger_validation(item_id: int) -> dict[str, int]:
        return {"item_id": item_id}

    @app.get("/_test/unhandled")
    def trigger_unhandled() -> None:
        raise RuntimeError("boom")

    with TestClient(app, raise_server_exceptions=False) as client:
        res_app = client.get("/_test/app-error")
        assert res_app.status_code == 409
        assert res_app.json() == {
            "error": {
                "code": "SAMPLE_DOMAIN_ERROR",
                "message": "Sample failure",
                "details": {"field": "name"},
            }
        }

        res_http = client.get("/_test/http-error")
        assert res_http.status_code == 404
        assert res_http.json() == {
            "error": {
                "code": "HTTP_404",
                "message": "Item missing",
                "details": None,
            }
        }

        res_val = client.get("/_test/validation/not-an-int")
        assert res_val.status_code == 422
        val_body = res_val.json()
        assert val_body["error"]["code"] == "VALIDATION_ERROR"
        assert val_body["error"]["message"] == "Request validation failed"
        assert isinstance(val_body["error"]["details"], list)

        res_unhandled = client.get("/_test/unhandled")
        assert res_unhandled.status_code == 500
        assert res_unhandled.json() == {
            "error": {
                "code": "INTERNAL_SERVER_ERROR",
                "message": "An unexpected internal error occurred",
                "details": None,
            }
        }
