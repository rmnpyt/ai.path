---
title: "Production AI Engineering"
sidebar:
  order: 1
---

Course overview — lessons will be published as we study them.

## Objective

**Objective:** Deploy and maintain reliable AI systems in production.

## Curriculum

| Module | Topics |
|---|---|
| 6.1 — AI system design | Service boundaries, scalability, architecture patterns |
| 6.2 — AI gateways | Provider routing, load balancing, fallback strategies |
| 6.3 — Caching | Exact caching, semantic caching, cache invalidation |
| 6.4 — Evaluation engineering | Evaluation datasets, regression testing, LLM-as-judge, human evaluation |
| 6.5 — Observability | Traces, metrics, logs, prompt and model versioning |
| 6.6 — AI security | Prompt injection, data leakage, tool permissions, tenant isolation |
| 6.7 — Cost engineering | Token budgets, model routing, quality-cost trade-offs |
| 6.8 — Distributed processing | Queues, background workers, event-driven architectures |
| 6.9 — Deployment | Docker, Kubernetes, cloud infrastructure, CI/CD |
| 6.10 — LLMOps | Experiment tracking, evaluation pipelines, rollbacks, model lifecycle |

## Practical laboratory

**Practical laboratory:** Build the AI Gateway and Inference Platform with multiple providers, local models, asynchronous processing, routing policies, caching, quotas, cost monitoring, distributed tracing and automated evaluation.

**Tools:** FastAPI, Redis, PostgreSQL, RabbitMQ, Docker, Kubernetes, AWS, OpenTelemetry, Prometheus, Grafana, Langfuse.

## Completion criterion

**Completion criterion:** Take an AI application from prototype to a deployed, observable, secure and maintainable production system.
