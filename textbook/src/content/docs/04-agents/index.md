---
title: "AI Agents & Integration"
sidebar:
  order: 1
---

Course overview — lessons will be published as we study them.

## Objective

**Objective:** Build intelligent systems that interact with their environment and execute multi-step tasks.

## Curriculum

| Module | Topics |
|---|---|
| 4.1 — Agent fundamentals | Agents versus workflows, autonomy, environment |
| 4.2 — Agent architectures | ReAct, planning and execution, routing |
| 4.3 — Tool engineering | Tool schemas, discovery, validation, permissions |
| 4.4 — Agent state | State machines, checkpoints, persistence |
| 4.5 — Memory systems | Short-term memory, long-term memory, retrieval |
| 4.6 — MCP | Protocol architecture, clients, servers, tools, resources, transports |
| 4.7 — Workflow orchestration | Conditional routing, parallel execution, subgraphs |
| 4.8 — Multi-agent systems | Delegation, coordination, communication |
| 4.9 — Human-in-the-loop | Approval, intervention, execution boundaries |
| 4.10 — Agent reliability | Loop prevention, recovery, idempotency, evaluation |

## Practical laboratory

**Practical laboratory:** Develop an enterprise workflow agent with custom MCP servers, database access, document retrieval, external API integration, human approval and persistent execution state. Implement a basic agent loop before introducing LangGraph.

**Tools:** Python, MCP SDK, LangGraph, FastAPI, Redis, PostgreSQL, RabbitMQ.

## Completion criterion

**Completion criterion:** Design stateful, reliable agents that interact with external services without giving the model unrestricted execution control.
