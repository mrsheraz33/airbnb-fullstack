# StayHouse

StayHouse is a full-stack house rental web application. Users can create accounts, browse listings, search by title or location, add rental properties with three images, manage their own listings, book available properties, cancel bookings, and rate listings after booking.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React 19, React Router DOM, Axios, Tailwind CSS 4, React Icons, React Toastify |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | JWT stored in an HTTP-only cookie, bcryptjs password hashing |
| File uploads | Multer |
| Image storage | Cloudinary, or local storage in `backend/public` |
| Build tool | Vite 7 |

## Features

- User signup, login, logout, and current-user retrieval
- Protected routes for authenticated users
- Listing creation with title, description, three images, rent, city, landmark, and category
- Listing update and deletion by the listing host
- Listing search by title, city, or landmark
- Category filtering for trending, rooms, villa, flat, pool house, PG, cabins, shops, and farmhouse
- Booking creation with check-in and check-out dates
- Booking cancellation by the guest or host
- Daily rent calculation with booking tax and charge values
- Ratings from 0 to 5, accepted only after the user has booked the listing
- Separate My Listing and My Booking views
- Responsive navigation and notification messages

## Screenshots

### Trending and category browsing

![Trending listings](images/tranding.JPG)

### Property listing

<table>
  <tr>
    <td><img src="images/listing.JPG" alt="Listing form"></td>
    <td><img src="images/editlisting.JPG" alt="Editing a listing"></td>
  </tr>
  <tr>
    <td><img src="images/farmhouse.JPG" alt="Farmhouse listing"></td>
    <td><img src="images/renthouse.JPG" alt="Rental house listing"></td>
  </tr>
</table>

### Authentication

<table>
  <tr>
    <td><img src="images/signup.JPG" alt="Signup page"></td>
    <td><img src="images/login.JPG" alt="Login page"></td>
  </tr>
</table>

### Search and property details

<table>
  <tr>
    <td><img src="images/searching.JPG" alt="Search results"></td>
    <td><img src="images/reserve.JPG" alt="Reservation view"></td>
  </tr>
</table>

### Booking and listing management

<table>
  <tr>
    <td><img src="images/booknow.JPG" alt="Book now screen"></td>
    <td><img src="images/mylisting.JPG" alt="My listing page"></td>
  </tr>
  <tr>
    <td><img src="images/update.JPG" alt="Update listing"></td>
    <td><img src="images/rating.JPG" alt="Listing rating"></td>
  </tr>
</table>

## Data Models

### User

| Field | Type | Notes |
|---|---|---|
| `userName` | String | Required |
| `email` | String | Required and unique |
| `password` | String | Stored as a bcrypt hash |
| `listing` | ObjectId array | References `Listing` records |
| `booking` | ObjectId array | References `Listing` records |

Timestamps are enabled.

### Listing

| Field | Type | Notes |
|---|---|---|
| `title` | String | Required |
| `description` | String | Required |
| `host` | ObjectId | Required reference to `User` |
| `guest` | ObjectId | Reference to the booking user |
| `image1`, `image2`, `image3` | String | Required image URLs or local paths |
| `rent` | Number | Required positive number |
| `city` | String | Required |
| `landMark` | String | Required |
| `category` | String | Required |
| `ratings` | Number | 0 to 5, default 0 |
| `ratingsCount` | Number | Default 0 |
| `ratedBy` | Object array | Stores user and rating pairs |
| `isBooked` | Boolean | Default false |

Timestamps are enabled.

### Booking

| Field | Type | Notes |
|---|---|---|
| `host` | ObjectId | Required reference to `User` |
| `guest` | ObjectId | Required reference to `User` |
| `listing` | ObjectId | Required reference to `Listing` |
| `status` | String | `booking` or `cancel`, default `booking` |
| `checkIn` | Date | Required |
| `checkOut` | Date | Required |
| `totalRent` | Number | Required |

Timestamps are enabled.

## API Endpoints

All endpoint paths are relative to the backend server URL.

### Authentication

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/user/signup` | No | Create a user and set the JWT cookie |
| POST | `/api/user/login` | No | Authenticate a user and set the JWT cookie |
| POST | `/api/user/logout` | No | Clear the JWT cookie |
| GET | `/api/user/currentuser` | Cookie JWT | Get the current user and populated listings/bookings |

### Listings

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/listing/add` | Cookie JWT | Create a listing with `image1`, `image2`, and `image3` files |
| GET | `/api/listing/get` | No | Return all listings, newest first |
| GET | `/api/listing/findlistingbyid/:id` | Cookie JWT | Get one listing by ID |
| POST | `/api/listing/update/:id` | Cookie JWT | Update a listing owned by the current user |
| DELETE | `/api/listing/delete/:id` | Cookie JWT | Delete a listing owned by the current user |
| POST | `/api/listing/ratings/:id` | Cookie JWT | Submit or update a 0-5 rating |
| GET | `/api/listing/search?query=<text>` | No | Search title, city, or landmark |

The listing add and update endpoints accept multipart form data. The upload middleware allows JPEG, PNG, and WebP files up to 5 MB each.

### Bookings

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/booking/create/:id` | Cookie JWT | Create a booking for an available listing |
| DELETE | `/api/booking/cancel/:id` | Cookie JWT | Cancel a booking as the guest or host |

Static uploads are served by the backend under `/uploads`.

## Frontend Routes

| Route | Access |
|---|---|
| `/` | Public home page with listings and category filters |
| `/signup` | Redirects to `/` when already authenticated |
| `/login` | Redirects to `/` when already authenticated |
| `/listing` | Authenticated listing setup |
| `/listing2` | Authenticated category selection |
| `/listing3` | Authenticated listing review and submission |
| `/mylisting` | Authenticated user's listings |
| `/mybooking` | Authenticated user's bookings |
| `/viewcard` | Authenticated listing details and owner actions |
| `/booked` | Authenticated booking confirmation |

Unknown routes render a 404 page.

## Project Structure

```text
airbnb-fullstack/
├── backend/
│   ├── config/
│   │   ├── cloudinary.js
│   │   ├── db.js
│   │   └── token.js
│   ├── controller/
│   │   ├── Booking.controller.js
│   │   ├── listing.Controller.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── isAuthMiddleware.js
│   │   └── multer.js
│   ├── models/
│   │   ├── Booking.model.js
│   │   ├── listing.model.js
│   │   └── userModel.js
│   ├── public/
│   ├── routers/
│   │   ├── booking.route.js
│   │   ├── listing.route.js
│   │   └── userRouter.js
│   ├── .env
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── component/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── images/
└── README.md
```

## Environment Variables

Create or update `backend/.env`.

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URL` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used to sign and verify JWT cookies |
| `PORT` | No | Backend port; defaults to `3000` |
| `FRONTEND_URL` | Yes for browser access | Allowed CORS origin, normally `http://localhost:5173` |
| `NODE_ENV` | No | Controls secure and SameSite cookie behavior |
| `CLOUDINARY_CLOUD_NAME` | For Cloudinary | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | For Cloudinary | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | For Cloudinary | Cloudinary API secret |

If all three Cloudinary variables are blank or missing, uploaded files remain in `backend/public` and are returned under the backend `/uploads` URL.

Create `frontend/.env` with:

```env
VITE_SERVER_URL=http://localhost:3000
```

Replace any checked-in database or secret values with credentials owned by you before running or deploying the project.

## Setup

### Prerequisites

- Node.js and npm
- A MongoDB database
- Optional Cloudinary account

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend starts with nodemon and listens on `PORT`, or on port `3000` when `PORT` is not set.

### Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local frontend URL. With the existing CORS configuration, it is normally `http://localhost:5173`.

## Frontend Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `frontend/dist` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the built frontend locally |

## Backend Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the backend with nodemon |
| `npm test` | Run backend route-registration and booking regression tests |

---
## Author

**Muhammad Sheraz**
Full Stack AI Engineer

- GitHub: [https://github.com/mrsheraz33](https://github.com/mrsheraz33)
- LinkedIn: [https://www.linkedin.com/in/muhammad-sheraz-858612385](https://www.linkedin.com/in/muhammad-sheraz-858612385)

---
