# Kubernetes flow (pods and service)

This diagram shows how Kubernetes runs the container and exposes it via a Service.

```
Client (kubectl port-forward / Ingress / pod)
                 |
                 v
        Service (stable DNS + ClusterIP)
                 |
     ---------------------------
     |            |            |
     v            v            v
  Pod A         Pod B         Pod C
 (FastAPI)     (FastAPI)     (FastAPI)
  IP:10.0.x    IP:10.0.y     IP:10.0.z
```

Step-by-step narration:
1. The client reaches the cluster using port-forwarding, an Ingress, or direct pod access.
2. The Service provides a stable DNS name and ClusterIP inside the cluster.
3. The Service load-balances traffic across multiple Pods.
4. Each Pod runs the FastAPI container and has its own IP.
5. Responses return to the client through the Service path.
