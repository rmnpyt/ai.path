# Applied AI Engineering — Learning Roadmap

**Status:** Approved high-level roadmap
**Approved:** December 11, 2026
**Related:** [AI Engineering Career Path](ai-engineering-career-path.md)

## 1. Direction and learning principles

This roadmap is designed for an experienced software engineer transitioning into Applied AI Engineering, not a beginner learning programming or data science. It builds on Python, performance-sensitive software, multithreading, data processing, backend engineering and DevOps.

The following two principles were explicitly agreed upon:

> I would prefer to treat each layer almost like an individual university course, with prerequisites, chapters, technical explanations, implementation exercises and assessments.

> We will not rush through the fundamentals just to start using AI frameworks. Equally, we will not spend months studying theory before building something practical.

Objectives:

- Understand underlying mechanisms rather than simply learn frameworks.
- Implement core AI components from scratch before introducing higher-level abstractions.
- Apply backend engineering, distributed systems and DevOps principles throughout.
- Develop portfolio projects incrementally as knowledge grows.
- Independently design production-grade AI systems.

## 2. High-level roadmap

| Layer | Technical focus | Estimated hours | Indicative weeks |
|---|---|---:|---:|
| 1 | AI & LLM Fundamentals | 42 | 3–4 |
| 2 | LLM Application Development | 42 | 3–4 |
| 3 | Retrieval-Augmented Generation (RAG) | 54 | 4–5 |
| 4 | AI Agents & Integration | 54 | 4–5 |
| 5 | Open-Source Models & Inference | 54 | 4–5 |
| 6 | Production AI Engineering | 54 | 4–5 |
| **Total** | **60 modules** | **300** | **22–28** |

The original indicative duration assumes roughly 10–15 hours per week; the 300-hour workload implies 20–30 weeks across that range, with 25 weeks at 12 hours/week. These are planning estimates, not deadlines. Portfolio polishing and deeper specialization may require more time.

Testing, evaluation, security and observability begin early and continue throughout the roadmap rather than being deferred to Layer 6.

## 3. Detailed technical curriculum

Each layer will subsequently receive its own university-style course syllabus with explicit prerequisites, chapters, technical explanations, implementation exercises and assessments. The modules below establish the approved scope, not the final lesson plans.

### Layer 1 — AI & LLM Fundamentals

**Objective:** Understand what happens behind an LLM API call.

| Module | Topics |
|---|---|
| 1.1 — AI landscape | AI, ML, deep learning, NLP, generative and discriminative models |
| 1.2 — Mathematical foundations | Vectors, matrices, probability, linear algebra, cosine similarity |
| 1.3 — Neural networks | Neurons, weights, biases, activation functions, loss functions, backpropagation |
| 1.4 — Tokenization | Tokens, vocabulary, BPE, token IDs |
| 1.5 — Embeddings | Vector representations, semantic similarity, embedding spaces |
| 1.6 — Transformers | Attention, self-attention, multi-head attention, positional encoding |
| 1.7 — LLM training | Pretraining, supervised fine-tuning, RLHF, DPO |
| 1.8 — LLM inference | Autoregressive generation, logits, softmax, temperature, top-k, top-p |
| 1.9 — Model architecture | Encoder-only, decoder-only, encoder-decoder, mixture of experts |
| 1.10 — Model limitations | Hallucinations, context windows, reasoning limitations, knowledge cutoffs |

```mermaid
flowchart TD
    A["Input text"] --> B["Tokenizer: token IDs"] --> C["Embedding layer"] --> D["Transformer blocks"] --> E["Logits and probabilities"] --> F["Sample next token"]
    F -->|Append token and continue| B
```

**Practical laboratory:** Implement a simple tokenizer, cosine similarity with NumPy, a small neural network, and simplified self-attention. Inspect token probabilities and generation behaviour; experiment with a small pretrained transformer.

**Tools:** Python, NumPy, PyTorch, Hugging Face, Jupyter.

**Completion criterion:** Explain how a text prompt becomes a generated response, including mathematical and architectural mechanisms.

---

### Layer 2 — LLM Application Development

**Objective:** Build reliable software applications powered by LLMs.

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

```mermaid
flowchart TD
    A["Client"] --> B["FastAPI"] --> C["LLM service abstraction"]
    C --> D["OpenAI"]
    C --> E["Anthropic"]
    C --> F["Local model"]
```

**Practical laboratory:** Build an LLM service from scratch with FastAPI, multiple model providers, streaming, structured responses, tool calling, token tracking and persistent conversation history. Initially avoid LangChain and LangGraph: implement the underlying mechanisms using direct SDKs and standard Python.

**Tools:** FastAPI, Pydantic, asyncio, HTTPX, provider SDKs, PostgreSQL, Pytest.

**Completion criterion:** Build a complete LLM-powered backend without relying on an AI orchestration framework.

---

### Layer 3 — Retrieval-Augmented Generation (RAG)

**Objective:** Design systems that retrieve relevant information and generate grounded answers.

| Module | Topics |
|---|---|
| 3.1 — Information retrieval | Keyword search, BM25, semantic search |
| 3.2 — Document ingestion | PDF, HTML, Markdown, structured data, metadata |
| 3.3 — Chunking strategies | Fixed-size, recursive, semantic, hierarchical |
| 3.4 — Embedding models | Dense and sparse embeddings, model selection |
| 3.5 — Vector databases | Indexing, similarity metrics, HNSW, ANN |
| 3.6 — Retrieval strategies | Metadata filtering, hybrid search, query transformation |
| 3.7 — Reranking | Cross-encoders, relevance scoring |
| 3.8 — Context construction | Context ordering, compression, token management |
| 3.9 — Advanced RAG | Multi-hop retrieval, hierarchical retrieval, GraphRAG concepts |
| 3.10 — RAG evaluation | Recall, precision, relevance, faithfulness, answer correctness |

```mermaid
flowchart TD
    A["Documents"] --> B["Parse and clean"] --> C["Chunking"] --> D["Embedding"] --> E["Vector database"]
    F["User query"] --> G["Query embedding"] --> H["Search and rerank"] --> I["Context + LLM"] --> J["Grounded answer with sources"]
    E --> H
```

**Practical laboratory:** Build a document intelligence system with ingestion, semantic and hybrid search, reranking, and answers with source citations. Integrate these capabilities into the language learning application.

**Tools:** PostgreSQL, pgvector, Qdrant, sentence-transformers, Hugging Face, Ragas.

**Completion criterion:** Design, implement, evaluate and optimize a RAG pipeline; explain retrieval strategy trade-offs.

---

### Layer 4 — AI Agents & Integration

**Objective:** Build intelligent systems that interact with their environment and execute multi-step tasks.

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

```mermaid
flowchart TD
    A["User objective"] --> B["Agent orchestrator: model, state, policy"]
    B --> C["MCP tools"]
    B --> D["REST APIs"]
    B --> E["Database"]
    C --> F["Evaluate outcome"]
    D --> F
    E --> F
    F -->|Continue| B
    F -->|Finish| G["Result"]
```

**Practical laboratory:** Develop an enterprise workflow agent with custom MCP servers, database access, document retrieval, external API integration, human approval and persistent execution state. Implement a basic agent loop before introducing LangGraph.

**Tools:** Python, MCP SDK, LangGraph, FastAPI, Redis, PostgreSQL, RabbitMQ.

**Completion criterion:** Design stateful, reliable agents that interact with external services without giving the model unrestricted execution control.

---

### Layer 5 — Open-Source Models & Inference

**Objective:** Reduce dependency on commercial providers and understand model execution infrastructure.

| Module | Topics |
|---|---|
| 5.1 — Model ecosystem | Open weights, model families, architectures, licensing |
| 5.2 — Hugging Face ecosystem | Transformers, datasets, tokenizers, model repositories |
| 5.3 — Local inference | CPU inference, GPU inference, Ollama, llama.cpp |
| 5.4 — Hardware architecture | GPUs, VRAM, memory bandwidth, CUDA fundamentals |
| 5.5 — Numerical precision | FP32, FP16, BF16, INT8, INT4 |
| 5.6 — Quantization | Weight quantization, GGUF, GPTQ, AWQ |
| 5.7 — Inference optimization | KV cache, batching, continuous batching, attention optimization |
| 5.8 — Model serving | vLLM, inference endpoints, concurrent requests |
| 5.9 — Fine-tuning | SFT, PEFT, LoRA, QLoRA, dataset preparation |
| 5.10 — Benchmarking | Throughput, latency, memory usage, TTFT, tokens per second |

Key performance metrics:

| Metric | Meaning |
|---|---|
| TTFT | Time to first token; initial response latency |
| TPOT | Time per output token; generation latency |
| Throughput | Tokens per second; model or system generation capacity |
| Resource utilization | GPU and VRAM usage; hardware efficiency |

**Practical laboratory:** Run local models, compare quantization levels, benchmark concurrent requests, serve a model through an API and fine-tune a small model using LoRA. Adapt experiments to available GPU and VRAM; powerful hardware is not required to begin.

**Tools:** PyTorch, Hugging Face, Ollama, llama.cpp, vLLM, PEFT, NVIDIA profiling tools.

**Completion criterion:** Select, serve, benchmark and optimize open-weight models according to application and hardware constraints.

---

### Layer 6 — Production AI Engineering

**Objective:** Deploy and maintain reliable AI systems in production.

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

**Practical laboratory:** Build the AI Gateway and Inference Platform with multiple providers, local models, asynchronous processing, routing policies, caching, quotas, cost monitoring, distributed tracing and automated evaluation.

**Tools:** FastAPI, Redis, PostgreSQL, RabbitMQ, Docker, Kubernetes, AWS, OpenTelemetry, Prometheus, Grafana, Langfuse.

**Completion criterion:** Take an AI application from prototype to a deployed, observable, secure and maintainable production system.


## 4. Portfolio development

Learning and portfolio development are integrated rather than separate activities.

| Project | Start | Primary learning objective |
|---|---|---|
| AI Fundamentals Lab | Layer 1 | Internal model mechanisms |
| Intelligent Language Platform | Layer 2 | LLM applications and RAG |
| Enterprise AI Workflow Agent | Layers 3–4 | Agents, MCP and integration |
| AI Gateway & Inference Platform | Layer 5 | Inference, scalability and LLMOps |

| Activity | L1 | L2 | L3 | L4 | L5 | L6 |
|---|---|---|---|---|---|---|
| Fundamentals lab | Build | | | | | |
| Language platform | | Start | RAG | Extend | Extend | Polish |
| Enterprise agent | | | Prepare | Build | Extend | Polish |
| Inference platform | | | | | Start | Build / polish |
| Production practices | Introduce | Apply | Apply | Apply | Apply | Deepen |

The fundamentals lab is a learning repository rather than a flagship product. The other three projects should be polished, documented and demonstrate professional engineering capabilities. This timeline is conceptual, not a fixed calendar.

## 5. Learning methodology

```mermaid
flowchart LR
    A["Understand: theory and internals"] --> B["Implement: build from scratch"]
    B --> C["Experiment: measure and compare"]
    C --> D["Integrate: apply to a project"]
    D --> A
```

Document and evaluate throughout the cycle. Every important concept should answer:

1. What is it?
2. Why does it exist?
3. How does it work internally?
4. How can we implement it ourselves?
5. What are its limitations and engineering trade-offs?

For example, before learning Qdrant's API, understand vector representations, similarity metrics, brute-force nearest-neighbour search, approximate nearest-neighbour algorithms and indexing trade-offs.

## 6. Estimated time commitment

Initial planning workload: **300 hours**.

| Weekly study time | Estimated weeks | Approximate months |
|---:|---:|---:|
| 5 hours | 60 | 13.8 |
| 10 hours | 30 | 6.9 |
| 12 hours | 25 | 5.8 |
| 15 hours | 20 | 4.6 |
| 20 hours | 15 | 3.5 |
| 30 hours | 10 | 2.3 |

Estimated weeks = total hours / weekly study hours (round up for whole-week scheduling). Estimated months = weeks / 4.345. Each layer's estimated weeks can be calculated using the same formula and its allocated hours.

## 7. Initial non-priorities

| Topic | Reason |
|---|---|
| Training an LLM from scratch | High computational cost and limited immediate relevance |
| Advanced mathematical proofs | Prioritize mathematics required to understand mechanisms |
| Traditional ML algorithm catalogs | Useful later but not the primary career objective |
| Learning every AI framework | Frameworks change; underlying concepts transfer |
| No-code AI automation platforms | Not central to the intended technical positioning |
| Kubernetes-heavy infrastructure from day one | Introduce complexity when warranted |
| Prompt engineering as a standalone specialization | One capability within broader engineering expertise |

Fundamental ML and deep learning remain in scope; the distinction is the depth appropriate to applied AI engineering.

## 8. Proposed repository organization

```text
ai.path/
├── README.md
├── doc/
│   ├── ai-engineering-career-path.md
│   ├── roadmap.md
│   └── progress.md
├── 01-ai-llm-fundamentals/
│   ├── README.md
│   ├── notes/
│   ├── labs/
│   └── experiments/
├── 02-llm-application-development/
├── 03-retrieval-augmented-generation/
├── 04-ai-agents-integration/
├── 05-open-source-models-inference/
├── 06-production-ai-engineering/
├── projects/
└── resources/
```

This is the proposed future structure, not a claim that all directories and files already exist. Each layer will contain a detailed syllabus, technical notes, runnable code, experiments, benchmarks and completion criteria. The central progress file will track studied, implemented and mastered concepts, including topics requiring further investigation.

## 9. Roadmap summary

| Metric | Approved plan |
|---|---|
| Technical layers | 6 |
| Learning modules | 60 |
| Estimated initial workload | 300 hours |
| Flagship portfolio projects | 3 |
| Fundamentals laboratory | 1 |
| Primary language | Python |
| Primary specialization | Applied AI Engineering |
| Secondary specialization | AI Infrastructure & LLMOps |
| Long-term direction | AI Systems Architecture |

The next curriculum development step, when requested, is the detailed Layer 1 university-style course. Preserve the balance between theory, implementation and experimentation throughout.
