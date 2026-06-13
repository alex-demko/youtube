# Mini DevOps Demo

A tiny FastAPI service plus Docker, Kubernetes, and Helm assets for teaching the basics in a short video.
Everything is in English so it is easy to narrate each piece step by step.

## Line-by-line walkthrough

Use this section as a script: it spells out what each file is doing almost line by line so you can narrate without pausing to think.

### `app/main.py`

1. Module docstring explains the goal (tiny service for container/orchestration demos).
2. Import `FastAPI` from the `fastapi` package to build the HTTP service.
3. Create the FastAPI app instance with the title "Mini DevOps Demo".
4. Define `format_message()` to build a small JSON dictionary.
5. Inside that function, `message` contains the greeting and `purpose` explains the teaching goal.
6. Register a GET handler on the root path (`@app.get("/")`).
7. The `root` function simply returns the dictionary from `format_message()`.
8. The `if __name__ == "__main__"` block lets you run the file directly.
9. Import `uvicorn` inside that block so the dependency only loads when needed.
10. Call `uvicorn.run` to bind on `0.0.0.0:8000`, matching the container and Kubernetes configs.

### `Dockerfile`

1. `FROM python:3.11-slim` keeps the image small and focused on runtime needs.
2. `WORKDIR /app` sets the working directory for subsequent commands.
3. `COPY requirements.txt .` copies dependency definitions, enabling Docker layer caching.
4. `RUN pip install --no-cache-dir --default-timeout=100 --retries 5 -r requirements.txt` installs dependencies with forgiving timeouts for slow Wi‑Fi.
5. `COPY app ./app` copies the actual FastAPI code into the image.
6. `EXPOSE 8000` documents the port the app will listen on.
7. `CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]` starts the web server and binds it to all interfaces.

### `k8s/manifest.yaml`

Deployment section:

1. `apiVersion: apps/v1` and `kind: Deployment` declare the resource type.
2. `metadata` gives the Deployment a name and labels for selection.
3. `spec.replicas` sets how many pods to run (1 for the demo).
4. `spec.selector.matchLabels` tells the Deployment which pods it owns.
5. `spec.template.metadata.labels` applies the same label to created pods.
6. `spec.template.spec.containers` defines the `api` container.
7. `image` points to `mini-devops-demo:latest`; swap with your registry image when publishing.
8. `imagePullPolicy: IfNotPresent` speeds local testing by avoiding needless pulls.
9. `ports.containerPort: 8000` matches the uvicorn port.
10. `env` injects `DEMO_MODE=kubernetes` to show environment variables.
11. `livenessProbe` uses HTTP GET on `/` with a short initial delay and 10s period.
12. `readinessProbe` also checks `/` but starts sooner and runs every 5 seconds.

Service section:

1. `apiVersion: v1` and `kind: Service` define the networking front door.
2. `metadata` includes the name and labels.
3. `spec.selector` routes traffic to pods with the `app=mini-devops-demo` label.
4. `spec.ports` exposes port 80 and forwards to container port 8000 over TCP.
5. `type: ClusterIP` keeps the service inside the cluster (port-forward or Ingress to reach it).

### Helm chart overview

`charts/mini-app/Chart.yaml`

1. `apiVersion: v2` enables modern chart features.
2. `name: mini-app` sets the chart name used in templating.
3. `version: 0.1.0` tracks chart changes.
4. `appVersion: "1.0.0"` describes the app version (independent of the chart version).
5. `description` is a human-readable summary.

`charts/mini-app/values.yaml`

1. `image.repository/tag/pullPolicy` configure which container image to run and how to pull it.
2. `service.type/port` control how Kubernetes exposes the app.
3. `replicaCount` sets how many pods to create.
4. `livenessProbe` and `readinessProbe` timings mirror the raw manifest defaults.

`charts/mini-app/templates/_helpers.tpl`

1. `mini-app.name` helper builds a Kubernetes-safe name from chart metadata.
2. `mini-app.fullname` prefixes the release name for uniqueness across namespaces.
3. `mini-app.chart` prints `<chart-name>-<chart-version>` for labels.

`charts/mini-app/templates/deployment.yaml`

1. Uses helpers to name the Deployment and apply consistent labels.
2. Pulls replica count, image info, and probe timings from `values.yaml` so users can override them.
3. Sets `DEMO_MODE=helm` to illustrate env var templating.
4. Probes hit `/` on port 8000, matching the FastAPI handler.

`charts/mini-app/templates/service.yaml`

1. Names the Service with the release-aware helper and labels it for selection.
2. Routes to pods labeled with the app name helper.
3. Exposes a single TCP port from values and forwards to container port 8000.

## Service

The app lives in `app/main.py` and returns a simple JSON payload at `/`.

### Run locally

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app/main.py
```

Visit http://127.0.0.1:8000/ to confirm the message.

## Docker

```bash
# Build the image
docker build -t mini-devops-demo:latest .

# Run the container
docker run --rm -p 8000:8000 mini-devops-demo:latest
```

> Tip: the Dockerfile uses longer pip timeouts/retries so it still succeeds on slow Wi‑Fi.

## Kubernetes (raw manifests)

The file `k8s/manifest.yaml` contains a Deployment and Service.

```bash
kubectl apply -f k8s/manifest.yaml
kubectl get pods -l app=mini-devops-demo
kubectl port-forward svc/mini-devops-demo 8000:80
```

## Helm chart

A minimal Helm chart lives in `charts/mini-app`.

```bash
helm install demo charts/mini-app
helm list
helm uninstall demo
```

### Overriding image

Provide the real image from your registry when installing:

```bash
helm install demo charts/mini-app \
  --set image.repository=ghcr.io/example/mini-devops-demo \
  --set image.tag=v1.0.0
```

## Notes for a quick walkthrough

- Start with the FastAPI handler and show the JSON response.
- Build the Docker image and run it locally.
- Apply the Kubernetes manifest to show pods and a service.
- Install the Helm chart and compare it to the raw manifest.
