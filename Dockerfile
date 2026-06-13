# Start from the small Python base image; we do not need build tools here.
FROM python:3.11-slim

# Set the working directory inside the image so future commands run from /app.
WORKDIR /app

# Copy dependency definitions first to leverage Docker layer caching.
COPY requirements.txt .

# Install Python packages with longer timeouts and retries so slow Wi‑Fi does not fail the build.
RUN pip install --no-cache-dir --default-timeout=100 --retries 5 -r requirements.txt

# Copy the application code into the image (after dependencies for better caching).
COPY app ./app

# Declare the port the FastAPI app listens on so platforms can map it easily.
EXPOSE 8000

# Launch the FastAPI app with uvicorn; host 0.0.0.0 makes it reachable from outside the container.
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
