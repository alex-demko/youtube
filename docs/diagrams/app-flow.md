# Mini app flow (request to response)

This diagram shows how a single HTTP request flows through the tiny FastAPI app.
Every box is a real step you can point to while explaining the code.

```mermaid
graph TD
    User[User / curl / browser] -->|HTTP GET /| LB[Container port 8000]
    LB --> Uvicorn[Uvicorn ASGI server]
    Uvicorn --> FastAPI[FastAPI app instance]
    FastAPI --> Route["/" route handler]
    Route --> Response[JSON response]
    Response --> User
```

Step-by-step narration:
1. The user sends a GET request to `/`.
2. The container exposes port `8000`, so the request reaches Uvicorn.
3. Uvicorn runs the ASGI server and forwards the request into FastAPI.
4. FastAPI matches the `/` route and calls the handler function.
5. The handler returns a small JSON object.
6. Uvicorn sends the JSON response back to the user.
