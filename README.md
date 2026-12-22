# AI Lead Qualification Assistant

An AI-powered Telegram assistant designed to automate customer communication, lead qualification, and manager notifications.

## Project Overview

This project demonstrates an end-to-end AI automation solution for businesses that need to collect, qualify, and manage incoming customer leads.

The assistant combines conversational AI, automated workflows, persistent data storage, and serverless cloud infrastructure.

## Key Features

- AI-powered customer conversations
- Automated lead qualification
- HOT, WARM, and COLD lead classification
- Customer session management
- Persistent lead storage
- Automated manager notifications
- Retry mechanisms for failed operations
- Duplicate prevention
- Telegram webhook integration
- Scheduled background processing
- Serverless cloud architecture

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Core application logic |
| Node.js | Local runtime |
| Telegram Bot API | Customer communication |
| Groq API | AI inference |
| GPT-OSS 20B | Language model |
| Cloudflare Workers | Serverless execution |
| Cloudflare D1 | SQL database |
| Webhooks | Event-driven communication |
| Cron Triggers | Scheduled processing |
| Git & GitHub | Version control |

## System Architecture

```mermaid
flowchart TD
    A[Customer] --> B[Telegram Bot]
    B --> C[Cloudflare Worker]
    C <--> D[Groq AI API]
    C <--> E[Cloudflare D1 Database]
    C --> F[Lead Qualification]
    F --> G[HOT / WARM / COLD]
    G --> H[Manager Notifications]
    I[Cron Trigger] --> J[Retry Processing]
    J --> C
```

## Business Value

The solution is designed to help businesses:

- Reduce manual customer communication
- Automate repetitive lead qualification tasks
- Identify high-priority sales opportunities
- Improve response times
- Organize customer information
- Reduce operational workload
- Minimize infrastructure costs

## Project Structure

```text
AI-Lead-Qualification-Assistant/
├── cloud/
│   ├── worker.js
│   └── schema.sql
├── ai.js
├── index.js
├── notifications.js
├── retry.js
├── sessions.js
├── storage.js
├── test-ai.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## Local Installation

Clone the repository:

```bash
git clone https://github.com/ai-sulaimanovalan/AI-Lead-Qualification-Assistant.git
cd AI-Lead-Qualification-Assistant
```

Install dependencies:

```bash
npm install
```

Create a local `.env` file using `.env.example` as a template.

Configure the required credentials and run:

```bash
node index.js
```

## Cloud Deployment

The cloud implementation uses Cloudflare Workers and Cloudflare D1.

Deployment requires:

- Cloudflare account
- D1 database configuration
- Database schema initialization
- Environment secrets
- Telegram webhook configuration
- Cron trigger configuration

## Security

Sensitive credentials must be stored in environment variables or cloud secrets.

Never commit API keys, bot tokens, or private credentials to the repository.

## Project Status

Working MVP developed as a practical AI automation and JavaScript portfolio project.

## Skills Demonstrated

- AI Automation
- JavaScript Development
- API Integration
- Conversational AI
- Telegram Bot Development
- Serverless Architecture
- SQL Database Integration
- Webhook Integration
- Error Handling
- Git Version Control

## Author

Alan Sulaimanov

AI Automation Developer

GitHub: https://github.com/ai-sulaimanovalan

LinkedIn: https://www.linkedin.com/in/alan-izatullaevich
