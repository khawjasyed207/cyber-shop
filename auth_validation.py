def validate_login(payload):
    if not isinstance(payload, dict):
        raise ValueError("Send an email address and password.")

    email = payload.get("email")
    password = payload.get("password")

    if not isinstance(email, str):
        raise ValueError("Enter an email address.")

    email = email.strip()
    local_part, separator, domain = email.partition("@")

    if (
        not separator
        or not local_part
        or not domain
        or "@" in domain
        or any(character.isspace() for character in email)
    ):
        raise ValueError("Enter a valid email address.")

    if not isinstance(password, str) or not password:
        raise ValueError("Enter your password.")

    return {"email": email, "password": password}
