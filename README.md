# Barbara Cafe & Bistro - Vercel Serverless & Telegram Bot Integration

This project is a high-performance, responsive React application built with TypeScript, Vite, and Tailwind CSS. It is configured as a pure Single Page Application (SPA) deployed to Vercel, with **Vercel Serverless Functions** powering the backend Telegram integrations.

---

## 🏗 Project Architecture

To ensure high reliability, fast deployment, and zero-maintenance server hosting, the application is designed to be fully serverless:

* **Frontend**: Pure client-side SPA. In production, Vite builds static assets into the `dist/` folder, which is distributed globally on Vercel's high-speed Edge CDN.
* **Serverless Endpoints (`/api/*`)**:
  * `/api/telegram`: Receives Telegram Webhook updates, validates incoming payloads, parses messages, and automatically sends replies back using the Telegram Bot API.
  * `/api/reservation`: Process reservation requests from the frontend and sends rich Markdown notifications to the restaurant's notification channel.
  * `/api/call-waiter`: Receives alerts when a table requests a waiter.
  * `/api/request-bill`: Handles customer requests for the bill (cash/card) at specific tables.
  * `/api/contact-staff`: Processes general customer feedback and direct inquiries.
* **Core Libraries (`/lib/*`)**:
  * `lib/telegram.ts`: A modular, lightweight, and robust Telegram client encapsulating bot interaction logic, error handling, payload parsing, and Markdown string escaping.
* **Types (`/types/*`)**:
  * `types/index.ts`: Centralizes global TypeScript typings for API request/response structures, Telegram webhook models, and reservations.

This approach completely removes the need for Express servers, `server.ts`, persistent server processes, or complex Docker configurations.

---

## 🤖 Telegram Bot Configuration Guide

### 1. Create a Telegram Bot
1. Open Telegram and search for the official **@BotFather**.
2. Start a chat and send the command `/newbot`.
3. Follow the instructions to choose a **Name** and a **Username** for your bot.
4. BotFather will generate an **HTTP API Token**. Save this value safely — this is your `TELEGRAM_BOT_TOKEN`.

### 2. Obtain Your Chat ID (`TELEGRAM_CHAT_ID`)
For group notifications (like reservations, waiter calls):
1. Create a new Telegram Group (e.g., "Barbara Notifications").
2. Add your newly created Bot to this Group as a member (and optionally make it an admin).
3. Send a dummy message inside the group (e.g., `test`).
4. Access the following URL in your web browser, replacing `<BOT_TOKEN>` with your bot token:
   `https://api.telegram.org/bot<BOT_TOKEN>/getUpdates`
5. Locate the `"chat"` object in the JSON response and copy the `"id"`. This ID usually starts with a minus sign (e.g., `-100213456789`). This is your `TELEGRAM_CHAT_ID`.

---

## ⚡ Deployment & Configuration

### 1. Set Up Vercel Environment Variables
Add the following Environment Variables in your Vercel Project Dashboard under **Project Settings > Environment Variables**:

| Variable Name | Description | Example / Format |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | The unique token returned by BotFather. | `1234567890:ABCdefGhIJKlmNoPQRsTUVwxyZ` |
| `TELEGRAM_CHAT_ID` | The ID of the chat/group where reservation alerts are sent. | `-1001234567890` or `987654321` |

### 2. Deploy to Vercel
You can deploy directly using Vercel GitHub integration or by running the Vercel CLI:
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy production
vercel --prod
```

### 3. Register the Webhook URL
To make your Telegram Bot interact with the `/api/telegram` serverless endpoint, you must register the webhook with Telegram:
1. Construct the webhook URL using your deployed Vercel domain:
   `https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=https://<YOUR_VERCEL_DOMAIN>/api/telegram`
2. Open this URL in your web browser.
3. You should see a JSON response indicating success:
   ```json
   {
     "ok": true,
     "result": true,
     "description": "Webhook was set"
   }
   ```

---

## 🧪 Testing and Verification

### 1. Test Webhook Responses (Receiving messages)
Send any message to your bot on Telegram.
* The bot should instantly reply: `Received: <your message>`.
* If you see no reply, check the **Function Logs** in the Vercel Dashboard for any errors under `/api/telegram`.

### 2. Test Reservation Alerts
Fill out the Reservation form in the Barbara web interface.
* Upon submission, the frontend makes a POST request to `/api/reservation`.
* Your Telegram Group/Chat should instantly receive a beautiful, formatted notification with all user details: name, phone, date, time, guests, and any comments.
