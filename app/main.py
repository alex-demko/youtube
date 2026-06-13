"""
Tiny API service used for Docker, Kubernetes, and Helm demonstrations.
All strings and comments are kept in English for easier narration.
This file is heavily commented so you can describe almost every line in a video.
"""

# Import the FastAPI framework we use to build the HTTP API.
from fastapi import FastAPI

# Instantiate a FastAPI application with a human-friendly title.
app = FastAPI(title="Mini DevOps Demo")


def format_message() -> dict:
    """Prepare the response payload so it is easy to spot in curl/browser output."""

    # Build and return a small JSON-able dictionary.
    # "message" contains the greeting text people will see at the root endpoint.
    # "purpose" explains what the demo is teaching (Docker, Kubernetes, Helm working together).
    return {
        "message": "Hello from the mini DevOps demo service!",
        "purpose": "Show how Docker images, Kubernetes manifests, and Helm charts fit together.",
    }


# Register a GET endpoint at the root URL ("/").
@app.get("/")
async def root():
    """Return a friendly JSON message that proves the service is running."""

    # Delegate to the helper so the response logic stays reusable and testable.
    return format_message()


# Allow the file to be executed directly with `python app/main.py` for local testing.
if __name__ == "__main__":
    # Import uvicorn here so it is only loaded when running this file as a script.
    import uvicorn

    # Use a development-friendly runner so people can start the app without extra tooling.
    # host="0.0.0.0" binds to all interfaces (needed inside containers),
    # and port=8000 matches the port exposed in the Dockerfile and Kubernetes manifests.
    uvicorn.run(app, host="0.0.0.0", port=8000)
