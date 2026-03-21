# Downloading the AI Model

The Sovereign Stack AI uses Llama 3.1 8B at Q4 quantization.
This model is approximately 4.5GB and is downloaded once.

## Recommended Model

**Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf**

Strong conversational capability for demonstrations and governance
interaction. Fits in 6-8GB RAM. Fast enough on CPU for responsive
answers without a GPU.

## Download Instructions

### Option 1 — wget (simplest)

```bash
mkdir -p ~/models
cd ~/models
wget https://huggingface.co/bartowski/Meta-Llama-3.1-8B-Instruct-GGUF/resolve/main/Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf \
  -O llama-3.1-8b-q4_k_m.gguf
```

### Option 2 — huggingface-cli

```bash
pip3 install huggingface_hub --break-system-packages
huggingface-cli download \
  bartowski/Meta-Llama-3.1-8B-Instruct-GGUF \
  Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf \
  --local-dir ~/models
```

## After Downloading

Set in your .env file:

```
AI_MODEL_PATH=~/models/llama-3.1-8b-q4_k_m.gguf
```

## Alternative Models

If hardware is more constrained (less than 8GB RAM available for AI):

**Llama 3.2 3B Q4** — fits in 2-3GB RAM, less capable but very fast.
Suitable for health monitoring and simple governance queries.

**Mistral 7B Q4** — similar size to Llama 3.1 8B, slightly faster on
CPU, excellent for structured governance interaction tasks.

## Storage Note

The model file goes in ~/models/ which should be on your system SSD,
not on the plot drive. The plot drive is for Signum mining only.

## License Note

Llama 3.1 is released under the Meta Llama 3.1 Community License.
It is free for community use. Review the license at:
https://huggingface.co/meta-llama/Meta-Llama-3.1-8B

*Communicate freely and prosper.* 🖖
