import os


def get_env(name: str, default: str | None = None) -> str:
    val = os.getenv(name)
    if val is not None and val.strip() != "":
        return val
    if default is None:
        raise RuntimeError(f"Missing required env var: {name}")
    return default


JWT_SECRET = os.getenv("JWT_SECRET", "dev-secret-change-me")
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./app.db")

