import logging

from app.schemas.contact import ContactRequest

logger = logging.getLogger("hitesh-portfolio-api")


def record_contact_message(payload: ContactRequest) -> None:
    logger.info(
        "contact_submission name=%s email=%s company=%s role=%s message_length=%s",
        payload.name,
        payload.email,
        payload.company,
        payload.role,
        len(payload.message),
    )
