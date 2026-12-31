"""Shared FastAPI dependencies."""

from fastapi import Request

from app.core.config import Settings, get_settings


def get_app_settings(request: Request) -> Settings:
    """Provide validated application settings from app state or cached config."""
    state_settings = getattr(request.app.state, "settings", None)
    if isinstance(state_settings, Settings):
        return state_settings
    return get_settings()
