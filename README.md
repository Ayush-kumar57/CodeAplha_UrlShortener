# 🔗 CodeAlpha URL Shortener - Backend

A robust and secure REST API built with Node.js, Express, and MongoDB to shorten long URLs, manage redirections, and track click analytics.

## 🚀 Features

- **URL Shortening:** Convert long, bulky URLs into clean, short links.
- **Instant Redirection:** Smooth and fast redirection from the shortened link to the original destination.
- **Analytics Tracking:** Automatically track total click counts for every shortened URL.
- **Security Protections:** Implemented network-level DNS fail-safes (`1.1.1.1` / `8.8.8.8`) to guarantee database uptime on restricted Windows environments.
- **Cross-Origin Resource Sharing (CORS):** Fully configured to securely connect with any modern frontend framework (React, Vue, etc.).

---

## 🛠️ Tech Stack

- **Runtime Environment:** Node.js (v24+)
- **Backend Framework:** Express.js
- **Database:** MongoDB Atlas (Cloud)
- **Object Data Modeling (ODM):** Mongoose
- **Process Manager:** Nodemon (Development auto-reload)

---

## 📁 Project Structure

```text
CodeAlpha_URLShortener/
├── backend/
│   ├── config/          # Database configuration settings
│   ├── controllers/     # Business logic for URL functions
│   ├── models/          # Mongoose database schemas
│   ├── routes/          # API route endpoints
│   ├── .env             # Environment variables (Private)
│   ├── .gitignore       # Untracked files list
│   ├── server.js        # Main entry point of the server
│   └── package.json     # App dependencies and scripts
```

---

## ⚙️ Prerequisites & Setup

### 1. Clone the Repository
```bash
git clone https://github.com
cd CodeAlpha_URLShortener/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file inside the `backend` folder and add your credentials:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@interview-ai-cluster.ht94zq5.mongodb.net/URLShortener?retryWrites=true&w=majority
```

### 4. Run the Application
For development mode with live reload:
```bash
npm run dev
```
The server will start running on **`http://localhost:5000`**.

---

## 📡 API Endpoints

### 1. Shorten a URL
- **Endpoint:** `POST /api/url/shorten` (or your configured shortening route)
- **Content-Type:** `application/json`
- **Request Body:**
  ```json
  {
    "longUrl": "https://example.com"
  }
  ```
- **Success Response (201):**
  ```json
  {
    "shortUrl": "http://localhost:5000/abcd123",
    "longUrl": "https://example.com",
    "urlCode": "abcd123",
    "clicks": 0
  }
  ```

### 2. Redirect Short URL
- **Endpoint:** `GET /:code`
- **Description:** Navigating to the shortened URL automatically increments the click count and redirects the user to the original website.

---

## 🔒 License

This project is licensed under the MIT License.
