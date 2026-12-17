# 🎻 Vinsky Frontend

<img width="2488" height="622" alt="image" src="https://github.com/user-attachments/assets/16e5a544-e29d-4af5-8426-c1b3aa56954e" />

React client consuming [Vinsky API](https://github.com/lbadiaestopa/vinsky-api) for managing orchestras, their members, programs, events, and musical scores. It provides structured access control, allowing users to collaborate within orchestras, organize rehearsals and concerts, and manage shared sheet music through secure file uploads.

## 🛠️ Tech Stack
- **Framework:** React 19
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router 7
- **HTTP client:** Axios

## 🪄 Features
- Secure user authentication with email and password or Google
- User registration with password confirmation
- Email verification for newly registered email and password accounts
- Verification email resend functionality
- Account-specific profile management
- Email reverification after email address changes
- Automatic sign-out after email address changes
- Orchestra administration dashboard
- Orchestra member management
- Program creation and management
- Rehearsal and concert scheduling
- Upcoming events overview
- PDF score browsing and downloading
- Role-based interface and permissions

<img width="1469" height="834" alt="Background" src="https://github.com/user-attachments/assets/3a48e05d-8512-4e26-bfb5-fd066e6afd57" />

## 🔐 Authentication & Account Management

### Authentication

- Traditional registration and login with email and password.
- Registration and login with Google through the backend OAuth 2.0 integration.
- Secure exchange of short-lived, single-use authentication codes using a PKCE-inspired flow.
- Authentication error handling and protected application routes.
- Email verification and verification email resend for unverified accounts.

### Profile Management

Users can update their profile details and delete their accounts, subject to API authorization rules. Available settings depend on the authentication method:

| Feature | Email and password | Google |
|---------|--------------------|--------|
| Edit name and surname | Yes | Yes |
| Change email address | Yes | No |
| Change local password | Yes | No |

Changing an email address requires the current password and explicit confirmation. After a successful update, all existing access tokens are revoked by the API, the frontend clears the local session, and the user is redirected to the login page. The new email address must be verified before signing in again.

Google accounts use their Google-managed email address and do not have a local password.

## 🚧 Setup & Installation
### Prerequisites
- Node.js (a version supported by the installed Vite release)
- Vinsky API running locally. Follow the API installation instructions [here](https://github.com/lbadiaestopa/vinsky-api#-setup--installation).

### Installation
1. Clone the repository
```bash
git clone https://github.com/lbadiaestopa/vinsky-front
cd vinsky-front
```
2. Install dependencies
```bash
npm install
```
3. Configure environment variables

Create a `.env` file in the project root and configure the API base URL:

```dotenv
VITE_API_URL=http://localhost:8000/api/v1
```

Google authentication is configured in the backend. Follow the [Vinsky API documentation](https://github.com/lbadiaestopa/vinsky-api) to configure the OAuth credentials and callback URL. No Google client secret is required in the frontend.

For production, set `VITE_API_URL` to the deployed API base URL before building the frontend. Never store secrets in `VITE_` environment variables, as they are exposed to the client.

4. Start the development server
```bash
npm run dev
```
### Base URL
The app will be available at:
```
http://localhost:5173
```

## 🐳 Docker

The project is fully dockerized using Docker Compose, providing the Laravel API, MySQL database, and React frontend as separate services.

### Requirements

- Docker Desktop

### Setup

Clone both repositories into the same parent directory:

- [Vinsky API](https://github.com/lbadiaestopa/vinsky-api)
- [Vinsky Frontend](https://github.com/lbadiaestopa/vinsky-front)

```text
parent-directory/
├── vinsky-api/
└── vinsky-front/
```

Configure the environment variables in both repositories before building the containers.

Navigate to the backend directory:

```bash
cd vinsky-api
```

Build and start the containers:

```bash
docker compose up -d --build
```

This will start the following services:

- **Backend:** Laravel API at `http://localhost:8000`
- **Frontend:** React application at `http://localhost:5173`
- **Database:** MySQL running inside Docker

To stop the containers:

```bash
docker compose down
```

To start them again:

```bash
docker compose up -d
```

### Database

The MySQL data is persisted in a Docker volume, so restarting or recreating the containers does not remove the database data.

If the database needs to be initialized from scratch, the volume can be removed and recreated:

```bash
docker compose down -v
```
```bash
docker compose up -d --build
```

> **Note:** Removing the volume deletes all database data, including seeded data and Passport credentials. Follow the API setup instructions to initialize the database and recreate the Passport personal access client if necessary.

## 👤 Demo accounts
To test the app, use the demo accounts created by the API seeders or create a new account.

| Role | Email | Password |
|---------|----------|-------------|
| Admin | beethoven@admin.com | password |
| Member | mozart@member.com | password |
| Member | bach@member.com | password |

> **Note:** Demo accounts are already verified. Newly registered email and password users must verify their email address before logging in. Google authentication is also available when configured in the backend.

##

👨🏻‍💻 Project developed by **Lluc Badia Estopà** - [LinkedIn](https://www.linkedin.com/in/lbadiaestopa) · [Github](https://github.com/lbadiaestopa)
