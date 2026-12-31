"""Health check response schema."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Structured response payload for service health checks."""

    status: Literal["ok"]
    service: str
    version: str
    environment: str
    timestamp: datetime
