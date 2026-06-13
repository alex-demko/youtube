# Docker flow (build and run)

This diagram shows how the Docker image is built and then run locally.

```mermaid
graph TD
    Dev[Developer] -->|docker build| Dockerfile[Dockerfile]
    Dockerfile --> Base[python:3.11-slim base image]
    Dockerfile --> Deps[Install requirements.txt]
    Dockerfile --> AppCopy[Copy app source]
    AppCopy --> Image[Final image]
    Dev -->|docker run -p 8000:8000| Container[Running container]
    Container --> Uvicorn[Uvicorn server on 0.0.0.0:8000]
    Uvicorn --> Response[HTTP responses]
```

Step-by-step narration:
1. `docker build` reads the Dockerfile from the project root.
2. Docker pulls the `python:3.11-slim` base image if needed.
3. Dependencies from `requirements.txt` are installed.
4. The application code is copied into the image.
5. Docker outputs a final image you can run.
6. `docker run -p 8000:8000` starts the container and exposes the port.
7. Uvicorn listens on `0.0.0.0:8000` inside the container.
8. Requests from your host reach the app and return responses.
