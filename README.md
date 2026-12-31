# Interview-Prep AI

An AI-powered full-stack interview and placement preparation platform built with the **MERN stack** and **Google Gemini AI**. Designed to streamline technical and non-technical interview readiness, the application generates tailored interview questions with on-demand concept explanations and organizes them into interactive, trackable study sessions.

## Key Features

* **AI-Generated Interview Questions:** Integrates Google Gemini (`@google/genai`) to generate role-, experience-, and topic-specific interview questions.
* **On-Demand Concept Explanations:** Generates deep-dive, structured explanations for individual concepts on demand so candidates can master the "why" behind every answer.
* **Rich Markdown & Code Rendering:** Renders AI explanations cleanly using `react-markdown`, `remark-gfm`, and `react-syntax-highlighter` for readable code snippets, tables, and structured formatting.
* **Session & Question Management:** Create, review, and delete study sessions; dynamically append new AI questions to existing sessions; pin high-priority questions; and attach custom personal notes.
* **Secure Authentication & Profiles:** Full JWT-based user authentication with `bcryptjs` password hashing, protected API routes, and profile image uploads powered by `multer`.
* **Responsive, Animated UI:** Built with **React 19**, **Tailwind CSS v4**, and **Framer Motion** for smooth transitions and toast notifications (`react-hot-toast`).

## Tech Stack

### Frontend (`frontend/interview-prep-ai`)
* **Core:** React 19, Vite 7, React Router v7
* **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, React Icons
* **Content & HTTP:** Axios, React Markdown, Remark GFM, React Syntax Highlighter, Moment.js

### Backend (`backend`)
* **Runtime & Framework:** Node.js (ES Modules), Express 5
* **Database & ODM:** MongoDB, Mongoose 9
* **AI Integration:** Google GenAI SDK (`@google/genai`)
* **Security & File Handling:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `multer`, `cors`, `dotenv`

## Architecture & Engineering Highlights

* **Separation of AI Generation & Persistence:** Decouples stateless AI generation endpoints (`/api/ai/*`) from session and question persistence (`/api/sessions/*`, `/api/questions/*`), allowing users to generate questions or deep-dive concept explanations independently before saving or updating state.
* **Protected REST API Design:** Every AI generation, session, and question endpoint is guarded by custom JWT verification middleware (`protect`) to prevent unauthorized API usage and protect user data.
* **Granular Question Operations:** Individual questions support targeted mutations—allowing users to pin key concepts, save personal revision notes, and incrementally expand sessions without regenerating existing data.
* **Structured AI Output Rendering:** Combines Gemini's generative capabilities with GFM Markdown and syntax highlighting on the client so multi-language code blocks and conceptual breakdowns render cleanly.

## Project Structure

```text
Interview-Prep/
├── backend/
│   ├── controllers/          # Auth, session, question, and Gemini AI handlers
│   ├── middleware/           # JWT auth protection and Multer upload config
│   ├── models/               # Mongoose schemas for Users, Sessions, and Questions
│   ├── routes/               # Express route definitions
│   ├── uploads/              # Uploaded user profile assets
│   └── server.js             # Express 5 application entry point
├── frontend/
│   └── interview-prep-ai/
│       └── src/              # React 19 components, pages, and API services
├── question.json             # Sample structured question data schema
├── session.json              # Sample session state data schema
└── README.md                 # Project documentation
```

## API Reference

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/profile` | Protected | Retrieve logged-in user profile |
| `POST` | `/api/auth/upload-image` | Public | Upload profile image via Multer |

### AI Generation (`/api/ai`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/generate-questions` | Protected | Generate tailored interview Q&A via Google Gemini |
| `POST` | `/api/ai/generate-explanation` | Protected | Generate an in-depth explanation for a specific concept |

### Study Sessions (`/api/sessions`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/sessions/create` | Protected | Create and store a new interview prep session |
| `GET` | `/api/sessions/my-sessions` | Protected | Fetch all sessions for the current user |
| `GET` | `/api/sessions/:id` | Protected | Retrieve details and questions for a session |
| `DELETE` | `/api/sessions/:id` | Protected | Delete a specific study session |

### Questions (`/api/questions`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/questions/add` | Protected | Append additional questions to an existing session |
| `POST` | `/api/questions/:id/pin` | Protected | Toggle pin status on a specific question |
| `POST` | `/api/questions/:id/note` | Protected | Add or update personal revision notes |

## Getting Started

### Prerequisites
* **Node.js** (v18 or higher)
* **MongoDB** (Local instance or MongoDB Atlas URI)
* **Google Gemini API Key**

### 1. Clone the Repository
```bash
git clone https://github.com/Prashant-treat/Interview-Prep.git
cd Interview-Prep
```

### 2. Configure & Run the Backend
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
```
Start the development server:
```bash
npm run dev
```

### 3. Configure & Run the Frontend
Open a new terminal window:
```bash
cd frontend/interview-prep-ai
npm install
npm run dev
```

## Contributing

Contributions, issues, and feature requests are welcome. Feel free to fork the repository and submit a pull request.

## License

This project is licensed under the ISC License.
