 # 🏠 House Rent System - Full Stack Web Application

Welcome to House Rent System, a modern, responsive, and fully functional web application built using *React (Frontend), Node.js, Express, and MongoDB (Backend)*. This platform allows landlords to list properties and tenants to browse, search, and book rental houses efficiently.

---

## 🖼 Preview

### 🏡 Homepage
![Homepage](images/tranding.JPG)

### 🏡 Homepage
![Homepage](images/farmhouse.JPG)

### 🏡 Booked House
![Homepage](images/renthouse.JPG)

### 📜 My Listings 
![Listings](images/mylisting.JPG)

### 🔎 Search House 
![Listings](images/searching.JPG)

### ⭐ Rating
![Listings](images/rating.JPG)

### ➕ Add Listing
![Listings](images/listing.JPG)

### 📝 Update Listing
![Listings](images/update.JPG)

### 👥 Signup Page
![Listings](images/signup.JPG)

### 🔑 Login Page
![Listings](images/login.JPG)

### 🏨 Booking Now
![Listings](images/booknow.JPG)


---

## 🚀 Features

- 📱 Fully responsive layout (mobile-first design)  
- 🏘 Browse available houses with images, details, and pricing  
- 🔎 Filter houses by location, type, and rent range  
- 📝 Booking form for tenants with email confirmation  
- 🔑 Admin panel for adding, updating, and deleting listings  
- 🕑 Manage availability and rental status  
- 📧 Contact form for inquiries  
- ⚛ *React Frontend* for smooth UI updates and state management  

---

## 🛠 Built With

- ✅ *Frontend*: React.js, HTML5, CSS3 (Flexbox/Grid, Animations), JavaScript (DOM, Events)  
- ✅ *Backend*: Node.js, Express.js  
- ✅ *Database*: MongoDB (NoSQL)  
- ✅ *Authentication*: JWT / Session-based login  
- ✅ *Email Service*: Nodemailer for booking notifications  

---

## ⚡ Features in Detail

1. *React Frontend*  
   - Dynamic rendering of property listings  
   - Component-based architecture (Navbar, Cards, Forms, Footer)  
   - State management for user login, bookings, and search filters

2. *Responsive Design*  
   Mobile-first approach ensures perfect viewing experience on phones, tablets, and desktops.

3. *Listings Management*  
   Landlords can add new houses with details like:
   - Title, Address, Price, Images
   - Type (Apartment, Villa, Single Room)
   - Availability status

4. *Search and Filter*  
   Tenants can filter properties by:
   - Location (City, Area)  
   - Price range  
   - House type  

5. *Booking System*  
   Tenants can book a property and send a request to landlords. Email notifications are sent for successful bookings.

6. *Admin Dashboard*  
   Admin can:
   - View all listings and tenants  
   - Update or delete house listings  
   - Manage users and bookings  

## Environment setup

Copy the example environment files and fill in your own values:

- `backend/.env.example` -> `backend/.env`
- `frontend/.env.example` -> `frontend/.env`

Backend variables:

- `PORT` - backend port (default: `3000`)
- `MONGODB_URL` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `FRONTEND_URL` - allowed frontend origin (default: `http://localhost:5173`)
- `NODE_ENV` - `development` or `production`

Frontend variable:

- `VITE_SERVER_URL` - backend base URL (default: `http://localhost:3000`)

Cloudinary is optional for local development. When all three Cloudinary values
are configured, listing images upload to Cloudinary; otherwise the backend
stores and serves them locally from its `public` directory under `/uploads`.

## Run locally

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

