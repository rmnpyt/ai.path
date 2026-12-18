---
title: "LLM Application Development"
sidebar:
  order: 1
---

Course overview — lessons will be published as we study them.

## Objective

**Objective:** Build reliable software applications powered by LLMs.

## Curriculum

| Module | Topics |
|---|---|
| 2.1 — Model APIs | Requests, responses, authentication, message roles |
| 2.2 — Prompt engineering | Instructions, zero-shot, few-shot, prompt templates |
| 2.3 — Context engineering | Context construction, prioritization, token budgets |
| 2.4 — Structured outputs | JSON Schema, Pydantic, validation |
| 2.5 — Streaming | Server-Sent Events, asynchronous generators |
| 2.6 — Tool calling | Function schemas, tool execution loops, result handling |
| 2.7 — Conversation management | History, persistence, summarization, state |
| 2.8 — Multimodal applications | Text, images, audio, document inputs |
| 2.9 — Provider abstraction | Unified interfaces, model selection, configuration |
| 2.10 — Reliability | Retries, timeouts, rate limits, exception handling, basic evaluation |

## Practical laboratory

**Practical laboratory:** Build an LLM service from scratch with FastAPI, multiple model providers, streaming, structured responses, tool calling, token tracking and persistent conversation history. Initially avoid LangChain and LangGraph: implement the underlying mechanisms using direct SDKs and standard Python.

**Tools:** FastAPI, Pydantic, asyncio, HTTPX, provider SDKs, PostgreSQL, Pytest.

## Completion criterion

**Completion criterion:** Build a complete LLM-powered backend without relying on an AI orchestration framework.
