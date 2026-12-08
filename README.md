# ZEYA

**A full-stack beauty and skincare e-commerce website.**

ZEYA is a project I built to explore how an online shopping website works behind the scenes as well as on the user side.

Users can browse beauty products, add items to their cart or wishlist, place orders, and manage their accounts. There's also an admin dashboard where products and customer orders can be managed.

I built this project using React, Node.js, Express, and MongoDB.

## Live Demo

- [Visit ZEYA](https://zeya-lyart.vercel.app/)
- [Backend API](https://zeya-backend-4i7m.onrender.com/)

The frontend is deployed on Vercel, the backend is hosted
on Render, and MongoDB Atlas is used as the cloud database.

The backend may take a little time to respond on the first
request because it is hosted on Render's free tier.

## What ZEYA offers

### Shopping experience
- User registration and login
- Browse Makeup, Skincare, Haircare, and Fragrance products
- Search, filter, and sort products
- View individual product details
- Add and remove products from the cart
- Save favourite products to a wishlist
- Place orders using Cash on Delivery
- View order history and cancel eligible orders
- Submit product reviews

### Admin dashboard
- Add new products
- Edit and delete existing products
- View customer orders and delivery details
- Update order statuses
- Cancel eligible orders
- Restore product stock when an order is cancelled

The website also has a responsive layout so it can be used on desktops, tablets, and mobile devices.

## Technologies used

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| JavaScript | Application logic |
| HTML5 and CSS3 | Structure and styling |
| Node.js | Backend runtime |
| Express.js | Backend APIs |
| MongoDB | Database |
| Mongoose | Database operations |
| JWT | User authentication |
| bcrypt | Password hashing |
| Axios | API requests |

## Project structure

I have kept the frontend and backend separate so they can run independently.

```text
ZEYA/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seedProducts.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── services/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Running the project

To run ZEYA locally, you'll need Node.js and MongoDB.

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
cd ZEYA
```

**2. Install and start the backend**

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
node server.js
```

**3. Install and start the frontend**

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## A note about payments

The current checkout supports Cash on Delivery. A real online payment gateway has not been integrated yet.

## What I learned

Building ZEYA helped me understand how different parts of a full-stack application work together.

I got practical experience with React components, REST APIs, authentication, MongoDB, Express routes, and managing data between the frontend and backend. I also worked on features like cart management, order processing, admin access, and responsive layouts.

It has been a valuable hands-on project, and there's still room to add more features and improve it.

## Screenshots

Here are a few screenshots of ZEYA showing the different parts of the website.

### Homepage
The main page with product categories and navigation.

![ZEYA Homepage](screenshots/homepage.png)

### Product Details
Individual product page with pricing, ratings, and shopping options.

![Product Details](screenshots/product-details.png)

### Shopping Cart
Users can review the products they've added before checkout.

![Shopping Cart](screenshots/cart.png)

### Checkout
Shipping details and order summary before placing an order.

![Checkout](screenshots/checkout.png)

### Admin Dashboard
The admin can manage products and keep track of customer orders.

![Admin Dashboard](screenshots/admin-dashboard.png)

### Mobile View
A look at ZEYA's responsive layout on smaller screens.

![Mobile View](screenshots/mobile-view.png)