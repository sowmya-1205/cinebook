# CineBook — Movie Ticket Booking App

A full-stack movie ticket booking web application built with the MERN-style stack (MongoDB, Express, React, Node.js). Users can register, search movies, select seats, book tickets, view booking history, and get personalized recommendations.

## Features

- **User Authentication** — Register and login with hashed passwords (bcrypt)
- **Movie Search** — Search movies by city and date
- **Show Timings** — View available showtimes for each movie
- **Seat Selection** — Interactive seat layout with three pricing tiers (Premium, Executive, Normal)
- **Double Booking Prevention** — Backend validation ensures a seat can't be booked twice
- **Booking Confirmation** — Instant confirmation with a unique booking ID
- **Booking History** — View all past and current bookings
- **Cancel Tickets** — Cancel any active booking
- **Recommendations** — Personalized movie suggestions based on booking history

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (via CDN, no build step), HTML, CSS |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | bcryptjs for password hashing |

## Project Structure

```
movie-ticket-booking/
├── server.js              # Express app entry point
├── package.json
├── seed.js                 # Seeds sample movies into the database
│
├── models/
│   ├── User.js              # User schema
│   ├── Movie.js              # Movie schema
│   └── Booking.js            # Booking schema
│
├── routes/
│   ├── auth.js                # Register / Login
│   ├── movies.js              # Search, seats, recommendations
│   └── bookings.js             # Book, history, cancel
│
└── public/
    └── index.html               # Full frontend (React)
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally

## Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/YOUR-USERNAME/movie-ticket-booking.git
cd movie-ticket-booking
```

**2. Install dependencies**
```bash
npm install
```

**3. Start MongoDB**

Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017`.

On Windows (Admin PowerShell):
```bash
net start MongoDB
```

**4. Seed sample movies (run once)**
```bash
node seed.js
```

**5. Start the server**
```bash
node server.js
```

**6. Open the app**

Visit [http://localhost:5000](http://localhost:5000) in your browser.

## Usage

1. **Register** a new account, then **log in**
2. **Search** for movies by entering a city and date
3. Click a **showtime** to open the seat layout
4. **Select a seat** and confirm your booking
5. View your tickets under **My Bookings**, and cancel if needed
6. Check the **For You** tab for movie recommendations based on your history

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in a user |
| GET | `/movies/search?location=&date=` | Search movies |
| GET | `/movies/seats/:movieId` | Get booked seats for a movie |
| GET | `/movies/recommend/:userId` | Get recommended movies |
| POST | `/bookings/book` | Book a seat |
| GET | `/bookings/history/:userId` | Get a user's booking history |
| POST | `/bookings/cancel/:id` | Cancel a booking |

## License

This project is for educational purposes.
