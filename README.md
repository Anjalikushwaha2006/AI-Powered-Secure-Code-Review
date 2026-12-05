# AI-Powered Code Understanding and Secure Code Review

React + Express + Gemini API seminar prototype.

## Requirements
- Node.js 22 or newer (check with `node -v`)
- VS Code
- Gemini API key from https://aistudio.google.com/apikey

## Backend
Open a terminal:
```powershell
cd server
npm install
Copy-Item .env.example .env
```
Open `server/.env` and paste your key after `GEMINI_API_KEY=`. Do not share this file or commit it.
Then run:
```powershell
npm run dev
```
Backend: http://localhost:5000

## Frontend
Open a second terminal:
```powershell
cd client
npm install
npm run dev
```
Open the local URL Vite prints (usually http://localhost:5173).

## Try it
Select Java, Python, JavaScript, C, or C++; paste a short code snippet and press Analyze Code.
AI output can be wrong or incomplete. Review every finding and test suggested changes. Do not paste private source code, credentials, or secrets.

## Security
The Gemini API key is stored only in the backend `.env` file. Never put it in React source code.
