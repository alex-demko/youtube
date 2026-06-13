# Helm flow (templates to Kubernetes objects)

This diagram shows how Helm turns templates into Kubernetes resources.

```mermaid
graph TD
    Dev[Developer] -->|helm install/upgrade| Helm[Helm CLI]
    Helm --> Values[values.yaml]
    Helm --> Templates[Chart templates]
    Values --> Render[Template rendering]
    Templates --> Render
    Render --> Manifests[Generated Kubernetes YAML]
    Manifests --> API[Kubernetes API server]
    API --> Deploy[Deployment]
    API --> Service[Service]
```

Step-by-step narration:
1. You run `helm install` or `helm upgrade`.
2. Helm reads `values.yaml` and the chart templates.
3. Helm renders the templates into plain Kubernetes YAML.
4. The rendered manifests are sent to the Kubernetes API server.
5. Kubernetes creates/updates the Deployment and Service.
