"""Configuration validation tests."""

import pytest
from app.core.config import DEFAULT_DEV_SECRET, Settings
from pydantic import ValidationError


def test_settings_accepts_comma_separated_cors_and_lowercase_log_level(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("LOG_LEVEL", "debug")
    monkeypatch.setenv("CORS_ORIGINS", "http://localhost:5173, https://app.worksync.local")

    settings = Settings(_env_file=None)
    assert settings.log_level == "DEBUG"
    assert settings.cors_origins == [
        "http://localhost:5173",
        "https://app.worksync.local",
    ]


def test_settings_accepts_json_cors_origins(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("CORS_ORIGINS", '["http://localhost:5173", "http://127.0.0.1:5173"]')

    settings = Settings(_env_file=None)
    assert settings.cors_origins == ["http://localhost:5173", "http://127.0.0.1:5173"]


@pytest.mark.parametrize(
    "kwargs",
    [
        {"app_name": "   "},
        {"app_env": "invalid-env"},
        {"api_v1_prefix": "api/v1"},
        {"log_level": "TRACE"},
        {"secret_key": "too-short"},
        {"app_env": "production", "secret_key": DEFAULT_DEV_SECRET},
    ],
)
def test_invalid_settings_fail_fast(kwargs: dict[str, str]) -> None:
    with pytest.raises(ValidationError):
        Settings(_env_file=None, **kwargs)
