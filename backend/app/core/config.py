"""Environment-driven application configuration with fail-fast validation."""

import json
from functools import lru_cache
from typing import Annotated, Any, Literal

from pydantic import field_validator, model_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

DEFAULT_DEV_SECRET = "dev-only-change-me-in-production-32chars"


class Settings(BaseSettings):
    """Typed backend settings loaded from environment variables or `.env`."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = "WorkSync API"
    app_version: str = "0.1.0"
    app_env: Literal["development", "test", "staging", "production"] = "development"
    debug: bool = False
    api_v1_prefix: str = "/api/v1"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"] = "INFO"
    secret_key: str = DEFAULT_DEV_SECRET
    cors_origins: Annotated[list[str], NoDecode] = ["http://localhost:5173"]

    @field_validator("app_name")
    @classmethod
    def validate_app_name(cls, value: str) -> str:
        """Ensure application name is non-blank."""
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("APP_NAME must not be empty")
        return cleaned

    @field_validator("api_v1_prefix")
    @classmethod
    def validate_api_prefix(cls, value: str) -> str:
        """Ensure API prefix starts with '/' and has no trailing slash."""
        cleaned = value.strip()
        if not cleaned.startswith("/"):
            raise ValueError("API_V1_PREFIX must start with '/'")
        return cleaned.rstrip("/") or "/api/v1"

    @field_validator("log_level", mode="before")
    @classmethod
    def normalize_log_level(cls, value: Any) -> Any:
        """Normalize log level names to uppercase before Literal validation."""
        if isinstance(value, str):
            return value.strip().upper()
        return value

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: Any) -> Any:
        """Accept either a JSON array string, comma-separated string, or list."""
        if isinstance(value, str):
            stripped = value.strip()
            if not stripped:
                return []
            if stripped.startswith("["):
                return json.loads(stripped)
            return [item.strip() for item in stripped.split(",") if item.strip()]
        return value

    @model_validator(mode="after")
    def validate_security_settings(self) -> "Settings":
        """Fail fast on weak or placeholder secrets."""
        if len(self.secret_key.strip()) < 16:
            raise ValueError("SECRET_KEY must be at least 16 characters long")
        if self.app_env in {"staging", "production"} and self.secret_key == DEFAULT_DEV_SECRET:
            raise ValueError("SECRET_KEY must be overridden outside development/test")
        return self


@lru_cache
def get_settings() -> Settings:
    """Return cached Settings instance validated at startup."""
    return Settings()
