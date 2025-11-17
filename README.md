# Spotify Microservices

This project demonstrates a microservices architecture for a Spotify-like application, focusing on user authentication and notifications. It comprises two main services: an Authentication Service and a Notification Service, communicating asynchronously via RabbitMQ.

## Features

### Authentication Service

*   **User Registration:** Allows new users to register with email and password.
*   **Google OAuth:** Supports authentication using Google accounts.
*   **JWT Authentication:** Secures API endpoints using JSON Web Tokens.
*   **RabbitMQ Integration:** Publishes `user_created` events to a RabbitMQ queue upon successful user registration.

### Notification Service

*   **Email Notifications:** Sends welcome emails to newly registered users.
*   **RabbitMQ Consumer:** Subscribes to the `user_created` queue to receive user registration events.
*   **Nodemailer:** Utilizes Nodemailer for sending emails, configured with OAuth2 for secure Gmail integration.

## Technologies Used

### Overall

*   **Node.js:** JavaScript runtime environment.
*   **Express.js:** Web application framework for Node.js.
*   **RabbitMQ:** Message broker for asynchronous communication between services.
*   **MongoDB:** NoSQL database for data storage (via Mongoose).

### Authentication Service

*   **Mongoose:** MongoDB object data modeling (ODM) for Node.js.
*   **bcryptjs:** For hashing passwords.
*   **jsonwebtoken (JWT):** For creating and verifying access tokens.
*   **passport & passport-google-oauth20:** For Google OAuth authentication.

### Notification Service

*   **Nodemailer:** Module for sending emails from Node.js applications.

## Prerequisites

Before running this project, ensure you have the following installed:

*   Node.js (v14 or higher)
*   npm (Node Package Manager)
*   MongoDB instance (local or cloud-hosted)
*   RabbitMQ server (local or cloud-hosted)
*   Google Cloud Project for OAuth 2.0 credentials (for Google Login and Nodemailer)

## Setup and Installation

### 1. Clone the repository

```bash
git clone <repository_url>
cd Spotify/microservices
```

### 2. Environment Variables

Each microservice requires its own `.env` file. Create `.env` files in `microservices/auth/` and `microservices/notification/` based on the examples below.

#### `microservices/auth/.env`

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
RABBITMQ_URL=amqp://localhost
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
```

#### `microservices/notification/.env`

```
PORT=3001
RABBITMQ_URL=amqp://localhost
EMAIL_USER=your_gmail_address
GOOGLE_CLIENT_ID=your_google_client_id_for_nodemailer
GOOGLE_CLIENT_SECRET=your_google_client_secret_for_nodemailer
REFRESH_TOKEN=your_google_refresh_token_for_nodemailer
```

**Note on Google OAuth Credentials:**
*   For the `auth` service, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are for enabling Google Login.
*   For the `notification` service, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `REFRESH_TOKEN` are for Nodemailer to send emails via Gmail using OAuth2. You will need to generate a refresh token for your Gmail account.

### 3. Install Dependencies

Navigate into each microservice directory and install its dependencies:

```bash
cd auth
npm install
cd ../notification
npm install
```

## Running the Application

To run each microservice, open separate terminal windows and execute the following commands in their respective directories:

### Authentication Service

```bash
cd microservices/auth
npm run dev
```

### Notification Service

```bash
cd microservices/notification
npm run dev
```

Ensure your MongoDB and RabbitMQ servers are running before starting the services.

## API Endpoints (Authentication Service)

The Authentication Service exposes the following API endpoints:

*   `POST /api/auth/register`: Register a new user.
*   `GET /api/auth/google`: Initiate Google OAuth login.
*   `GET /api/auth/google/callback`: Google OAuth callback URL.

Further API documentation can be found by exploring the `microservices/auth/src/routes/auth.routes.js` file.
