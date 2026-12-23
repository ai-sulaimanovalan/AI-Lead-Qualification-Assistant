# AI Lead Qualification Assistant

A Telegram assistant that collects customer inquiries, qualifies leads using AI, and sends notifications to managers.

## Project Overview

The assistant guides customers through a structured conversation, collecting their name, required service, budget, and project deadline.

Groq AI analyzes the submitted information, assigns a lead category, and generates recommendations for the manager.

The project includes a local Node.js implementation and a serverless cloud implementation.

## Key Features

- Structured customer conversations
- AI-powered lead qualification
- HOT, WARM, and COLD lead classification
- Customer session management
- Persistent lead storage
- Automated manager notifications
- AI analysis recovery
- Exponential retry delays
- Telegram update deduplication in the cloud version
- Webhook authentication
- Scheduled background processing

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Application logic |
| Node.js | Local runtime |
| Telegram Bot API | Customer communication |
| Groq API | AI inference |
| GPT-OSS 20B | Language model |
| Cloudflare Workers | Serverless execution |
| Cloudflare D1 | SQL database |
| JSON | Local data storage |
| Webhooks | Event-driven communication |
| Cron Triggers | Scheduled processing |
| Git & GitHub | Version control |

## System Architecture

```mermaid
flowchart TD
    A[Customer] --> B[Telegram Bot]
    B --> C[Cloudflare Worker]
    C <--> D[Groq AI API]
    C <--> E[Cloudflare D1]
    C --> F[Lead Qualification]
    F --> G[HOT / WARM / COLD]
    G --> E
    H[Cron Trigger] --> I[Background Queues]
    E <--> I
    I --> J[Manager Notifications]
    I --> D
```

## Lead Qualification

| Category | Description |
|---|---|
| HOT | Clear requirements, defined budget, and readiness to start |
| WARM | Customer interest with some requirements still undefined |
| COLD | Preliminary interest without a clear commitment |

The AI returns a structured JSON response containing:

- Lead category
- Classification reason
- Recommended next action

## Local and Cloud Implementations

| Feature | Local | Cloud |
|---|---|---|
| Runtime | Node.js | Cloudflare Workers |
| Telegram integration | Polling | Webhook |
| Lead storage | JSON file | Cloudflare D1 |
| Session storage | In-memory Map | Cloudflare D1 |
| Background processing | Node.js interval | Cron Trigger |
| Notification attempts | Maximum 5 | Maximum 5 |
| AI retry attempts | Maximum 3 | Maximum 3 |
| Update deduplication | Not implemented | Implemented |

## Business Value

The assistant helps businesses collect customer requirements consistently, prioritize incoming leads, and reduce manual qualification work.

Managers receive customer information, AI classification results, and recommendations for follow-up.

## Project Structure

```text
AI-Lead-Qualification-Assistant/
|-- cloud/
|   |-- worker.js
|   `-- schema.sql
|-- ai.js
|-- index.js
|-- notifications.js
|-- retry.js
|-- sessions.js
|-- storage.js
|-- test-ai.js
|-- package.json
|-- package-lock.json
|-- .env.example
|-- .gitignore
`-- README.md
```

## Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/ai-sulaimanovalan/AI-Lead-Qualification-Assistant.git
cd AI-Lead-Qualification-Assistant
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env` file using `.env.example` as a template.

| Variable | Purpose |
|---|---|
| TELEGRAM_BOT_TOKEN | Telegram bot authentication |
| GROQ_API_KEY | Groq API authentication |
| MANAGER_CHAT_ID | Manager's private Telegram chat |
| WEBHOOK_SECRET | Cloud webhook authentication |

### 4. Start the local application

```bash
npm start
```

Use a separate Telegram bot token for local testing if the cloud webhook is active. Polling and webhook delivery cannot operate simultaneously for the same bot.

### 5. Test AI integration

```bash
npm run test:ai
```

This command submits a sample lead to the Groq API and displays the classification, reason, and recommendation.

A valid Groq API key is required. This is a manual integration test rather than an automated test suite.

## Cloud Deployment

The cloud implementation uses Cloudflare Workers and Cloudflare D1.

Deployment requires:

1. Create a Cloudflare Worker.
2. Deploy the code from `cloud/worker.js`.
3. Create a D1 database.
4. Initialize the database using `cloud/schema.sql`.
5. Bind the database to the Worker as `DB`.
6. Configure the required environment secrets.
7. Register the Telegram webhook at `/webhook` with the configured secret token.
8. Configure a Cron Trigger for background queue processing.

## Reliability

The application includes retry mechanisms for failed AI requests and manager notifications.

Failed AI analyses can be retried up to three times after the initial analysis. Notification delivery is limited to five attempts per notification cycle.

The cloud implementation also uses database-backed update deduplication and conditional queue updates to reduce duplicate processing.

## Security

- Credentials are loaded from environment variables or Cloudflare secrets.
- The cloud webhook validates the Telegram secret token.
- SQL queries use parameter binding.
- Local credentials and customer data files are excluded from Git.
- Real API keys and customer records must never be committed.

## Project Status and Limitations

This project is a practical AI automation MVP developed for portfolio demonstration.

The local implementation stores active sessions in memory. The cloud implementation uses persistent database storage.

Production use would require additional monitoring, automated testing, rate limiting, and customer data retention policies.

## Skills Demonstrated

- AI Automation
- JavaScript Development
- API Integration
- Structured AI Outputs
- Telegram Bot Development
- Serverless Architecture
- SQL Database Integration
- Webhook Authentication
- Background Queue Processing
- Error Handling
- Git Version Control

## Author

Alan Sulaimanov

AI Automation Developer

GitHub: https://github.com/ai-sulaimanovalan

LinkedIn: https://www.linkedin.com/in/alan-izatullaevich
