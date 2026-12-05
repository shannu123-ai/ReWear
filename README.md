# ReWear

ReWear is a sustainable pre-loved fashion marketplace built as a responsive HTML, CSS, and JavaScript storefront with a Flask and SQLite backend.

## Features

- Browse fashion for women, men, kids, babies, and unisex audiences
- Search products and filter listings by category or brand
- View product details, wishlist items, and shopping bag items
- Register and sign in with session-based authentication
- Sell or exchange listed items through the marketplace
- Add products and cart items through REST API endpoints
- Place demo orders and view order history
- Responsive desktop and mobile navigation

## Technology Stack

- **Frontend:** HTML5, CSS3, vanilla JavaScript
- **Backend:** Python, Flask
- **Database:** SQLite
- **Authentication:** Flask sessions and Werkzeug password hashing
- **Fonts:** Google Fonts

## Project Structure

```text
ReWear/
├── app.py          # Flask server and REST API
├── rewear.db       # SQLite database
├── index.html      # Homepage
├── shop.html       # Product catalogue
├── product.html    # Product details
├── cart.html       # Shopping bag
├── sell.html       # Seller/exchange page
├── style.css       # Shared styles
├── script.js       # Product data and frontend interactions
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.9 or newer
- Flask

Install the backend dependency:

```bash
pip install Flask
```

### Run the Flask Application

From the project directory:

```bash
python app.py
```

Open `http://127.0.0.1:5000`.

The app creates `rewear.db` and initializes the required tables automatically when the server starts.

For frontend-only development, VS Code Live Server can also serve the HTML files on port `5501`.

> Set `REWEAR_SECRET_KEY` to a secure random value before deploying:
>
> ```bash
> set REWEAR_SECRET_KEY=your-secret-key
> python app.py
> ```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/register` | Register a user |
| `POST` | `/api/login` | Log in and create a session |
| `POST` | `/api/logout` | Log out |
| `GET` | `/api/profile` | Get the authenticated user's profile |
| `GET` | `/api/products` | List/search products |
| `POST` | `/api/products` | Create a product |
| `PUT` | `/api/products/<id>` | Update an owned product |
| `DELETE` | `/api/products/<id>` | Delete an owned product |
| `GET` | `/api/cart` | View the user's cart |
| `POST` | `/api/cart` | Add an item to the cart |
| `DELETE` | `/api/cart/<id>` | Remove an item from the cart |
| `POST` | `/api/orders` | Place a demo order |
| `GET` | `/api/orders` | View order history |
| `POST` | `/api/exchanges` | Submit an exchange request |
| `GET` | `/api/admin/stats` | View marketplace statistics |

Most cart, order, profile, product-management, and exchange operations require authentication.

## Database

The SQLite schema includes tables for:

- `users`
- `products`
- `cart`
- `orders`
- `order_items`
- `exchanges`

Foreign keys and unique cart/user-product combinations are enforced.

## Demo Notes

- Product images and fonts are loaded from external sources.
- Order placement is demo-only; no real payment is processed.
- The default secret key is for local development only.
