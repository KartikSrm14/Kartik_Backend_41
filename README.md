# PhoneDB — MERN Stack App

A full-stack Node.js application using **MongoDB, Express, EJS, and Passport.js** for authentication with complete Phone CRUD operations.

---

## Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Runtime      | Node.js                           |
| Framework    | Express.js                        |
| Database     | MongoDB + Mongoose                |
| Templating   | EJS                               |
| Auth         | Passport.js + express-session     |
| Password     | bcryptjs                          |

---

## Project Structure

```
/models
  user.js          — User schema (phoneNumber, password, gender, monthlyIncome, phones[])
  phone.js         — Phone schema (phoneName, price, isIOS, owner ref)

/routes
  userRoutes.js    — GET/POST /register, GET/POST /login, POST /logout
  phoneRoutes.js   — GET /phones, POST /phones/new, POST /phones/:id/delete

/views
  register.ejs     — Registration form
  login.ejs        — Login form
  phones.ejs       — Phone list + add form (protected)

/public
  style.css        — Dark theme UI styles

app.js             — Main entry point
package.json
```

---

## Setup Instructions

### Prerequisites
- **Node.js** v16+ → https://nodejs.org
- **MongoDB** running locally on port `27017`
  - Install: https://www.mongodb.com/try/download/community
  - Start: `mongod` (or via service/brew)

### Installation

```bash
# 1. Navigate to project folder
cd phonedb-mern

# 2. Install dependencies
npm install

# 3. Start MongoDB (if not already running)
mongod

# 4. Run the app
npm start
# or for auto-reload during development:
npm run dev
```

### Access

Open your browser at → **http://localhost:3000**

---

## Routes Reference

| Method | Route               | Description                         | Auth Required |
|--------|---------------------|-------------------------------------|---------------|
| GET    | `/`                 | Redirects to `/phones` or `/login`  | —             |
| GET    | `/register`         | Show registration form              | No            |
| POST   | `/register`         | Create account + auto login         | No            |
| GET    | `/login`            | Show login form                     | No            |
| POST   | `/login`            | Authenticate user                   | No            |
| POST   | `/logout`           | Log out current user                | Yes           |
| GET    | `/phones`           | List all phones                     | Yes           |
| POST   | `/phones/new`       | Create a new phone                  | Yes           |
| POST   | `/phones/:id/delete`| Delete a phone by ID                | Yes           |

---

## Validation Rules

**Registration:**
- `phoneNumber` — Required, 10–15 digits only, must be unique
- `password` — Required, minimum 6 characters
- `gender` — Required, one of: Male / Female / Other
- `monthlyIncome` — Optional, non-negative number

**Phone Creation:**
- `phoneName` — Required, non-empty string
- `price` — Required, non-negative number
- `isIOS` — Optional checkbox (defaults to false)

---

## Notes

- Passwords are hashed with **bcryptjs** before storage
- Sessions are stored in-memory (replace with `connect-mongo` for production)
- The logged-in user's phone number is shown in the top-right navbar
- Each phone card shows its owner and creation date
- Phones are linked to users via ObjectId references and `.populate()`
