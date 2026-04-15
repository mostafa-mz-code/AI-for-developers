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
 