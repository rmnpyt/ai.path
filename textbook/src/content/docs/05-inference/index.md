---
title: "Open-Source Models & Inference"
sidebar:
  order: 1
---

Course overview — lessons will be published as we study them.

## Objective

**Objective:** Reduce dependency on commercial providers and understand model execution infrastructure.

## Curriculum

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

## Practical laboratory

**Practical laboratory:** Run local models, compare quantization levels, benchmark concurrent requests, serve a model through an API and fine-tune a small model using LoRA. Adapt experiments to available GPU and VRAM; powerful hardware is not required to begin.

**Tools:** PyTorch, Hugging Face, Ollama, llama.cpp, vLLM, PEFT, NVIDIA profiling tools.

## Completion criterion

**Completion criterion:** Select, serve, benchmark and optimize open-weight models according to application and hardware constraints.
