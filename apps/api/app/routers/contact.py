from fastapi import APIRouter, HTTPException, Request, status

from app.schemas.contact import ContactRequest, ContactResponse
from app.services.mailer import record_contact_message
from app.utils.rate_limit import InMemoryRateLimiter

router = APIRouter()
limiter = InMemoryRateLimiter(limit=5, window_seconds=60)


@router.post("/contact", response_model=ContactResponse)
def contact(payload: ContactRequest, request: Request) -> ContactResponse:
    if payload.website:
        return ContactResponse(success=True, message="Thanks, Hitesh will get back soon.")

    client_host = request.client.host if request.client else "unknown"
    if not limiter.allow(client_host):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many contact requests. Please try again shortly.",
        )

    record_contact_message(payload)
    return ContactResponse(success=True, message="Thanks, Hitesh will get back soon.")
