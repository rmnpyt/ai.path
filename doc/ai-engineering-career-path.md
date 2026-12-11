# AI Engineering Career Path

This document captures the initial career discussion and proposed direction. It is a starting point, not a finalized roadmap.

AI engineering is a natural evolution of existing software engineering experience rather than a complete career change. With a background in Python, performance-sensitive applications, multithreading, data analysis, and a focus on backend engineering, FastAPI, microservices, Docker and DevOps, the foundation for Applied AI Engineering and Generative AI Engineering is already substantial.

The recommendation is to extend the backend and DevOps learning path into AI engineering, not abandon it. Production-grade AI applications require much more than calling an LLM API.

## 1. Understanding the different AI career paths

| Career path | Primary focus | Fit for current background |
|---|---|---|
| AI Research Scientist | Developing new models and algorithms | Lower |
| Machine Learning Engineer | Training, evaluating and deploying ML models | Moderate |
| Applied AI Engineer | Building real-world AI-powered systems | Very high |
| Generative AI Engineer | LLMs, RAG, agents and multimodal applications | Very high |
| AI Integration Engineer | Integrating AI into existing business systems | Very high |
| MLOps / LLMOps Engineer | AI infrastructure, deployment and observability | High |
| AI Solutions Architect | Designing enterprise AI systems | Strong long-term direction |

**Recommended direction: Applied AI Engineering with strong backend and infrastructure expertise**, rather than limiting the scope to prompt engineering or basic AI integrations.

## 2. How existing skills fit into AI engineering

```mermaid
flowchart TD
    A["Existing foundation: Python, software engineering, multithreading, data processing, performance optimization"]
    A --> B["Backend: FastAPI, PostgreSQL, Redis, async programming, microservices"]
    A --> C["AI: LLMs, embeddings, RAG, tool calling, agents, evaluation"]
    A --> D["Infrastructure: Docker, Kubernetes, cloud, message brokers, CI/CD"]
    A --> E["AI operations: observability, inference optimization, model serving, cost and quality control"]
    B --> F["Applied AI Engineer"]
    C --> F
    D --> F
    E --> F
```

The objective is to design, build, deploy and maintain production-grade AI systems, adding AI-specific expertise to several years of engineering experience.

## 3. Relevance to the Canadian job market

The initial discussion identified the following illustrative roles and skills. These examples are retained as discussion notes; their current availability and original posting sources have not been independently verified for this document.

| Company | Position | Relevant skills |
|---|---|---|
| iA Financial Group | Senior AI Engineer – Gen AI and Agentic | Python, RAG, agents, enterprise integration |
| Amgen | Software Engineer – Applied AI | Python, LLMs, RAG, application integration |
| Capco | AI Engineer – Generative AI & Agentic Systems | Python, LangGraph, AWS, evaluation |
| Ranger AI | Applied AI Engineer | Backend engineering, APIs, databases, LLMs |
| Cognizant | Python + AI Engineer | Backend services, vector search, AI evaluation |

The key observation is that traditional software engineering expertise complements AI-specific skills. This is not a comprehensive labour market analysis or a verified list of open positions.

## 4. What to learn

| Layer | Topics |
|---|---|
| 01 – AI and LLM fundamentals | Tokens, transformers, attention, embeddings, inference, sampling, context windows, quantization |
| 02 – LLM application development | Model APIs, streaming, structured outputs, function calling, prompt engineering, context engineering |
| 03 – Retrieval-Augmented Generation (RAG) | Document processing, chunking, vector databases, semantic search, hybrid search, reranking |
| 04 – AI agents and integration | Tool calling, orchestration, state management, memory, MCP, human-in-the-loop workflows |
| 05 – Open-source models and inference | Hugging Face, PyTorch fundamentals, Ollama, vLLM, GPU inference, fine-tuning, LoRA |
| 06 – Production AI engineering | Evaluation, observability, guardrails, security, caching, cost optimization, scalability, LLMOps |

It is not necessary to become an expert in neural network training before building AI applications. However, understanding what happens beneath the abstraction layers is important. For example, learn tool calling at the API level before using LangChain or LangGraph.

## 5. Portfolio projects worth building

Avoid building ten small projects that are essentially wrappers around ChatGPT. Three substantial, well-engineered projects can demonstrate considerably more.

### Project 1 — Intelligent Language Learning Platform

**Intermediate · Applied AI and RAG**

Extend the existing language note application into an intelligent learning system that understands users' vocabulary, mistakes, learning history and proficiency.

```mermaid
flowchart TD
    A["Next.js frontend"] --> B["FastAPI backend"]
    B --> C["PostgreSQL: learning history"]
    B --> D["Vector search: personal context"]
    B --> E["LLM service: adaptive exercises"]
```

**Engineering skills demonstrated:** personalized retrieval, context engineering, structured generation, embeddings, background workers and AI evaluation.

### Project 2 — Enterprise AI Workflow Agent

**Advanced · Agentic AI and system integration**

Build an AI agent capable of interacting with databases, documents, external APIs and internal business services to accomplish complex tasks.

```mermaid
flowchart TD
    A["User request"] --> B["Agent orchestrator: planning and tool selection"]
    B --> C["Database tool"]
    B --> D["Document tool"]
    B --> E["External APIs"]
    C --> F["Validation / human approval"]
    D --> F
    E --> F
```

**Engineering skills demonstrated:** MCP servers, tool calling, agent state, asynchronous execution, authorization, retries, audit logs and human approval.

### Project 3 — AI Gateway and Inference Platform

**Advanced · AI infrastructure and LLMOps**

Build a unified service that connects applications to multiple commercial and locally hosted AI models through a single API.

```mermaid
flowchart TD
    A["Client applications"] --> B["AI Gateway: routing, caching, rate limits, authentication, fallback"]
    B --> C["OpenAI"]
    B --> D["Anthropic"]
    B --> E["Local models"]
    C --> F["Monitoring: latency, cost, quality"]
    D --> F
    E --> F
```

**Engineering skills demonstrated:** distributed systems, model serving, load balancing, asynchronous programming, caching, benchmarking, Docker and observability.

The third project is particularly aligned with experience in performance-sensitive software development and can differentiate this portfolio from basic AI chatbot projects.

## 6. A potential technology stack

| Layer | Technologies |
|---|---|
| Programming | Python, TypeScript |
| Backend | FastAPI, Pydantic, asyncio |
| AI providers | OpenAI, Anthropic, Gemini |
| AI orchestration | LangGraph, direct model SDKs |
| Local inference | Ollama, vLLM |
| Databases | PostgreSQL, pgvector, Redis |
| Integration | MCP, REST APIs, webhooks |
| Message brokers | RabbitMQ, Kafka |
| Evaluation | Ragas, custom evaluation pipelines |
| Observability | Langfuse, OpenTelemetry, Prometheus |
| Infrastructure | Docker, Kubernetes, AWS |
| Frontend | Next.js |
| Testing | Pytest, integration and AI regression tests |

These are potential technologies, not a mandatory checklist to learn simultaneously.

## 7. Topics to explore

The discussions should go beyond tutorials and focus on understanding AI systems from an engineering perspective.

- **LLMs:** How do they actually work internally?
- **AI integration:** How do we connect LLMs to existing applications and services?
- **AI agents:** What makes an application genuinely agentic rather than a predefined workflow?
- **RAG:** How can we give AI access to private, domain-specific information?
- **MCP:** How does it work, and how can we build our own MCP servers?
- **Local AI:** How do we run, deploy and optimize our own models?
- **Fine-tuning:** When is it necessary, and when is RAG a better solution?
- **AI system design:** How do companies architect reliable, scalable AI applications?
- **Career strategy:** How can previous experience be positioned when applying for AI engineering positions?
- **Portfolio:** How can projects demonstrate professional engineering competence rather than tutorial-level knowledge?

## 8. Career positioning

Rather than aiming to become:

> A Python developer who knows how to use AI APIs.

Aim to become:

> A software engineer specializing in the architecture, integration, deployment and optimization of intelligent systems.

This positioning preserves the value of previous experience while opening opportunities in AI engineering, backend engineering, AI infrastructure and eventually AI architecture.

There is no need to finalize a roadmap or select a portfolio project immediately. First explore the outstanding questions, establish a clear mental model of the AI ecosystem, then design a learning and portfolio strategy around technical interests and career objectives.
