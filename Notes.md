# AI for Developers

## Introduction to AI models

AI Engineering is the practice of designing, building, and maintaining production-ready software systems that use artificial intelligence models as core components.  
While researchers create new AI models, AI engineers focus on applying those models to real-world products. They bridge the gap between complex research and useful, scalable applications.

## What Problems Does It Solve?

AI engineering tackles challenges that standard software or raw AI models cannot solve alone:

- Handling "Probabilistic" Systems: Traditional software is deterministic (same input = same output). AI is probabilistic and unpredictable. AI engineers build guardrails and evaluation systems to ensure these models behave reliably in production.
- Knowledge Gaps & Hallucinations: Models like ChatGPT have knowledge cutoffs and can "hallucinate" facts. AI engineers solve this using Retrieval-Augmented Generation (RAG), which connects models to live, private, or real-time data sources.
- Data Overload: Companies generate massive amounts of unstructured data (emails, videos, logs) that humans can't process manually. AI engineers build automated data pipelines to analyze this information at scale.
- Operational Inefficiencies: They solve business "busywork" by automating repetitive tasks like:
- Customer Support: Chatbots that handle 24/7 routine queries.
  - Predictive Maintenance: Identifying equipment failures before they happen by analyzing sensor data.
  - Fraud Detection: Spotting anomalies in financial transactions in real-time.
- Production Readiness: A model working on a laptop isn't the same as one serving millions of users. AI engineers solve for latency, cost optimization, and scalability using tools like Docker and Kubernetes.

## Key Components of the Field

- Prompt Engineering: Designing structured inputs (often in natural language) to get consistent outputs from Large Language Models (LLMs).
- AI Orchestration: Using frameworks like LangChain or LlamaIndex to chain multiple AI steps together into a workflow.
- Evaluation & Monitoring: Constantly checking if a model's accuracy is dropping over time (model drift) and updating it as needed.

## What is an LLM

A Large Language Model is system that's trained to understand and generate human language.

LLM are as good as the data they are trained with, garbage-in garbage-out

Building a LLM requires massive amount of data and computing power which only a handful of companies can provide.

we don't need to build our own LLM model, instead we need to learn how to use one just like using a DBMS instead of creating one from ground-up.

AI is just Auto-complete on steroids!

## What can you do with Language Models

here is the typical application structure

- frontend: build with React, View, Angular...
- backend: build with any technology Node, Python...
- database: to store data
- LLM: ready to generate or process content

LLM is not the center of our application it is the SUPPORTING SYSTEM

you give it **input** ---> LLM ---> **response**

and the way we use that response is very dependant to the features we have in our application:

- Summarization
- Content Generation
- Text Classification
- Translation
- Data Extraction
- Chat Interfaces

like Amazon's product summarization, or text translation or we can give it a missy data and prompt it to categorize it's content, or give it a PDF file and tell it to summarize it.

the input and output of an LLM can be anything like, TEXT, IMAGE, JSON object, NUMBER....

## Tokens

When we send a prompt to a LLM

- "What is the capital of France?"

it doesn't process the prompt as plain text

- "What" "is" "the" "capital" "of" "France" "?"

it breaks the text down into small **tokens**, these tokens can be a:

- Whole words ("Paris")
- Parts of words ("engi""neer")
- Punctuation
- Emojis
- letter
- basically anything

**Note**: **Tokens** are not the same as characters or words, they are something in between!

### Why tokens matter?

Large Language Models (LLMs) break text into tokens because computers cannot understand raw text; they only understand numbers. Tokenization is the essential bridge that converts human language into a numerical format the model can mathematically process.

#### What are Tokens?

Tokens are the fundamental "building blocks" of language for an AI. Depending on the model's design, a single token can be:

- A whole word (e.g., "apple")
- A part of a word (e.g., "unbelievable" might be split into "un", "believ", and "able")
- A single character or punctuation mark (e.g., "!", "@")
- Whitespace or special formatting (e.g., a new line \n or a space)

As a general rule of thumb, 1,000 tokens is roughly equal to 750 words in English.

#### Why LLMs Break Text into Tokens

1.  Mathematical Processing: LLMs are essentially massive calculators. By assigning each unique token a specific number (a Token ID), the model can perform the complex math required to predict the next piece of text.
2.  Vocabulary Efficiency: If an LLM tried to memorize every possible word in every language, its "vocabulary list" would be millions of items long. By using sub-word tokens (like "ing" or "pre"), it can build almost any word from a much smaller set of roughly 50,000 to 100,000 tokens.
3.  Handling the Unknown: Breaking words into pieces allows the model to understand words it has never seen before. For instance, if it knows "astro" and "physics," it can make sense of "astrophysics" even if that specific full word wasn't in its training data.

#### Why Tokens Matter to You

- Context Limits: Every model has a "context window," which is the maximum number of tokens it can remember at one time. If your conversation exceeds this limit, the AI will start "forgetting" the beginning of the chat.
- Cost: AI providers (like OpenAI or Anthropic) usually charge you based on the number of tokens processed, not the number of questions asked.
- Speed: Generating more tokens takes more time. Short, concise prompts usually result in faster responses.
- Reasoning Quality: How text is tokenized can affect how well the AI "understands" it. For example, complex math or code often breaks into more tokens, which can sometimes make it harder for the model to see the full pattern.


### Count Tokens

In JS, we can use `tiktoken` npm package to count the number of tokes in a text before sending that text to an LLM, useful for setting limits for usable tokens per user


### Choosing the Right Model

consider these when choosing a model

- Reasoning
- Speed
- Cost
- Context 
- Modalities
- Privacy

1. Reasoning

how smart the model needs to be.

- Complex reasoning ---> Larger model 
- Basic Tasks, like extract/ classify/ summarize ---> Smaller model

2. Speed
Bigger models are tend to be slower specially when generating long outputs.

- Bigger models = Slower
- Smaller models = Faster

3. Modalities 
what kind of input/output we need from a model.

text is the most common form, but newer models can process Image, Video or Audio as well.

these models are called `LMMs` Large Multi-Modal Models

4. Cost
Based on number of tokens, the mote tokes used the higher the cost

5. Context Window
How much data a model should process. 

`Input` `Response` `Chat History`

6. Privacy
If the model needs to process private data like medical-history we don't wanna send that to the OpenAI 

- Commercial ❌
- Open-Source Self-Hosted ✅
 
 
 ## Understand and Change LLM Settings
 
 Ohhh this is a *great* question — now you’re stepping into real builder territory 😈

Short answer: **YES — but it depends on what you’re using (local vs commercial).** And the level of control can be wildly different.

---

## 🧠 1. Local LLMs (Maximum Freedom 🔓)

If you run models locally (like via **Ollama, LM Studio, llama.cpp, etc.**), you basically get **full control** over generation settings.

You can tweak things like:

* **temperature** → randomness (low = focused, high = creative)
* **top_p** → controls probability sampling (alternative to temperature)
* **max_tokens** → how long the output can be
* **top_k** → limits token choices
* **repeat_penalty** → avoids repetition
* **stop sequences** → where the model should stop
* **formatting / system prompts** → full control over behavior

👉 Example (typical local config):

```json
{
  "temperature": 0.7,
  "top_p": 0.9,
  "max_tokens": 512,
  "repeat_penalty": 1.1
}
```

💡 With local models, you can even:

* Modify **tokenizers**
* Fine-tune models
* Change inference behavior
* Control streaming, batching, memory

Basically… you’re the boss.

---

## ☁️ 2. Commercial APIs (Controlled Freedom 🎛️)

When using APIs (like OpenAI-style services), you still get **a lot of control**, but within limits.

Most platforms allow:

* ✅ `temperature`
* ✅ `top_p`
* ✅ `max_tokens` (or output length)
* ✅ `stop` sequences
* ✅ sometimes `presence_penalty` / `frequency_penalty`

But:

* ❌ You **can’t change the model internals**
* ❌ You **can’t retrain (unless fine-tuning is offered)**
* ❌ Some parameters may be locked or abstracted

👉 Example API call:

```json
{
  "model": "some-model",
  "temperature": 0.8,
  "max_tokens": 300,
  "top_p": 1
}
```

💡 Some newer APIs even **hide these settings** to simplify things — especially in chat-based systems.

---

## ⚖️ Key Difference (This is important)

| Feature           | Local LLM 🖥️ | Commercial API ☁️ |
| ----------------- | ------------- | ----------------- |
| Parameter control | Full          | Partial           |
| Model internals   | Yes           | No                |
| Fine-tuning       | Yes           | Limited           |
| Ease of use       | Harder        | Easier            |
| Cost              | Hardware      | Pay-per-use       |

---

## 🧩 For YOU (based on what you're building)

Since you’re:

* building apps (React Native 👀)
* thinking about your own backend

👉 A **power move combo** would be:

* Use **commercial API** for production reliability
* Experiment with **local LLMs** for:

  * testing prompts
  * custom behavior
  * offline features later 👀

---

## ⚡ Real Talk

If your goal is to build something unique (not just another app):

* APIs = fast, scalable, reliable
* Local = **control + differentiation**

The real pros eventually use **both**.

---

If you want, I can show you:

* how to plug these parameters into your Node backend 🔥
* or how to run a local model and control it from your app

Just say the word 😏


### How to change LLM settings for local LLM

Yesss 🔥 now we’re getting into the *real control panel* of LLMs — this is where things start to feel powerful.

I’ll break it down cleanly for both **Ollama** and **LM Studio**, because they handle settings a bit differently.

---

# 🧠 1. Ollama — CLI + Config-Based Control

Ollama is more “developer style” — you control behavior via **commands or Modelfiles**.

## ⚡ Quick way (CLI run)

You can pass parameters directly:

```bash
ollama run llama3 \
  -t 0.7 \
  -p 0.9 \
  -n 512
```

👉 Meaning:

* `-t` → temperature
* `-p` → top_p
* `-n` → max tokens

---

## 🧩 Advanced way (Modelfile — THIS is where magic happens 😈)

You can create your own custom model config:

```bash
ollama create mymodel -f Modelfile
```

### Example `Modelfile`:

```txt
FROM llama3

PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER repeat_penalty 1.1
PARAMETER num_predict 512

SYSTEM "You are a helpful but slightly sarcastic assistant."
```

Then run it:

```bash
ollama run mymodel
```

💡 This is insanely powerful because:

* You “bake” behavior into the model
* You can create multiple personalities/configs
* Perfect for apps 👀

---

## 🧪 Pro tip (API usage)

If you’re calling Ollama from your backend:

```bash
POST http://localhost:11434/api/generate
```

```json
{
  "model": "llama3",
  "prompt": "Explain React Native",
  "options": {
    "temperature": 0.7,
    "top_p": 0.9,
    "num_predict": 300
  }
}
```

👉 This is what you’ll use in your Node/Express backend 🔥

---

# 🎛️ 2. LM Studio — GUI Control (Super Easy)

LM Studio is more visual — you tweak things with sliders.

## 🖱️ Inside the UI:

When you load a model and open chat:

You’ll see controls like:

* **Temperature** slider
* **Top-P**
* **Max Tokens / Context Length**
* **Repeat penalty**

👉 Just adjust them live — no config file needed.

---

## ⚙️ Advanced (Local Server Mode)

LM Studio can run as an API server (like Ollama 👀):

* Turn on **“Local Server”**
* Then call it like OpenAI API

Example:

```json
{
  "temperature": 0.8,
  "top_p": 0.95,
  "max_tokens": 300
}
```

💡 This is PERFECT for your React Native app backend.

---

# ⚡ Key Differences (Real Builder Insight)

* **Ollama**

  * More control
  * Better for backend + automation
  * Modelfiles = reusable configs

* **LM Studio**

  * Easier to experiment
  * Visual tuning
  * Great for testing prompts quickly

---

# 😈 My Recommendation for YOU

Since you’re building real apps:

👉 Use this workflow:

1. **LM Studio**

   * Experiment with temperature/top_p visually
   * Find the “feel” you want

2. Move to **Ollama**

   * Lock those settings in a Modelfile
   * Use via API in your backend

---

# 🧨 One Last Thing (Most People Miss This)

These settings are not just “technical” — they define your product personality:

* Low temp → serious, precise (like docs)
* High temp → creative, fun (like chat apps)
* High repeat penalty → less annoying loops

👉 You’re not just tuning a model…
You’re designing a *character*.

---

If you want next level 🔥
I can help you:

* create a **perfect config preset** for your movie app
* or build a backend that dynamically changes these settings per feature

Just tell me 😏
