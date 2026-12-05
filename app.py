
import os
import sqlite3
from functools import wraps
from flask import Flask, request, jsonify, session, send_from_directory
from werkzeug.security import generate_password_hash, check_password_hash

# --------------------------------------------------
# 1. FLASK CONFIGURATION
# --------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, "rewear.db")

app = Flask(__name__)
app.secret_key = os.environ.get("REWEAR_SECRET_KEY", "change-this-secret-key")


# --------------------------------------------------
# 2. DATABASE CONNECTION
# --------------------------------------------------

def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def init_db():
    db = get_db()

    db.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            brand TEXT,
            audience TEXT,
            category TEXT,
            subcategory TEXT,
            aesthetic TEXT,
            occasion TEXT,
            price REAL NOT NULL,
            original_price REAL,
            size TEXT,
            colour TEXT,
            condition TEXT,
            season TEXT,
            age_group TEXT,
            image TEXT,
            description TEXT,
            seller_id INTEGER,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (seller_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS cart (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER DEFAULT 1,
            UNIQUE(user_id, product_id),
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            total REAL NOT NULL,
            status TEXT DEFAULT 'Placed',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            price REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        );

        CREATE TABLE IF NOT EXISTS exchanges (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_name TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'Pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );
    """)

    db.commit()
    db.close()


# --------------------------------------------------
# 3. HELPER FUNCTIONS
# --------------------------------------------------

def login_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if not session.get("user_id"):
            return jsonify({"error": "Please log in first"}), 401
        return function(*args, **kwargs)
    return wrapper


def product_to_dict(product):
    return dict(product)


# --------------------------------------------------
# 4. FRONTEND ROUTE
# --------------------------------------------------

@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/<path:filename>")
def frontend_files(filename):
    allowed_files = {"style.css", "script.js"}
    if filename in allowed_files:
        return send_from_directory(BASE_DIR, filename)
    return jsonify({"error": "File not found"}), 404


# --------------------------------------------------
# 5. USER REGISTRATION
# --------------------------------------------------

@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({"error": "All fields are required"}), 400

    if len(password) < 8:
        return jsonify({"error": "Password must contain at least 8 characters"}), 400

    db = get_db()

    try:
        cursor = db.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            (name, email, generate_password_hash(password))
        )
        db.commit()

        return jsonify({
            "message": "Registration successful",
            "user_id": cursor.lastrowid
        }), 201

    except sqlite3.IntegrityError:
        return jsonify({"error": "Email already registered"}), 409

    finally:
        db.close()


# --------------------------------------------------
# 6. USER LOGIN
# --------------------------------------------------

@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    db = get_db()
    user = db.execute(
        "SELECT * FROM users WHERE email = ?",
        (email,)
    ).fetchone()
    db.close()

    if not user or not check_password_hash(user["password"], password):
        return jsonify({"error": "Invalid email or password"}), 401

    session.clear()
    session["user_id"] = user["id"]

    return jsonify({
        "message": "Login successful",
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"]
        }
    })


# --------------------------------------------------
# 7. USER LOGOUT AND PROFILE
# --------------------------------------------------

@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out successfully"})


@app.route("/api/profile", methods=["GET"])
@login_required
def profile():
    db = get_db()
    user = db.execute(
        "SELECT id, name, email, created_at FROM users WHERE id = ?",
        (session["user_id"],)
    ).fetchone()
    db.close()

    if not user:
        session.clear()
        return jsonify({"error": "User not found"}), 404

    return jsonify(dict(user))


# --------------------------------------------------
# 8. PRODUCTS - VIEW AND SEARCH
# --------------------------------------------------

@app.route("/api/products", methods=["GET"])
def get_products():
    db = get_db()

    query = request.args.get("search", "").strip()
    category = request.args.get("category")
    audience = request.args.get("audience")
    brand = request.args.get("brand")

    sql = "SELECT * FROM products WHERE 1=1"
    params = []

    if query:
        sql += " AND (name LIKE ? OR brand LIKE ? OR description LIKE ?)"
        term = f"%{query}%"
        params.extend([term, term, term])

    if category:
        sql += " AND category = ?"
        params.append(category)

    if audience:
        sql += " AND audience = ?"
        params.append(audience)

    if brand:
        sql += " AND brand = ?"
        params.append(brand)

    sql += " ORDER BY created_at DESC"

    products = db.execute(sql, params).fetchall()
    db.close()

    return jsonify([product_to_dict(p) for p in products])


# --------------------------------------------------
# 9. ADD A PRODUCT
# --------------------------------------------------

@app.route("/api/products", methods=["POST"])
@login_required
def add_product():
    data = request.get_json(silent=True) or {}

    required_fields = ["name", "price"]

    for field in required_fields:
        if data.get(field) is None or str(data.get(field)).strip() == "":
            return jsonify({"error": f"{field} is required"}), 400

    try:
        price = float(data["price"])
        if price <= 0:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({"error": "Price must be a positive number"}), 400

    db = get_db()

    cursor = db.execute("""
        INSERT INTO products (
            name, brand, audience, category, subcategory,
            aesthetic, occasion, price, original_price, size,
            colour, condition, season, age_group, image,
            description, seller_id
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        data["name"],
        data.get("brand"),
        data.get("audience"),
        data.get("category"),
        data.get("subcategory"),
        data.get("aesthetic"),
        data.get("occasion"),
        price,
        data.get("originalPrice"),
        data.get("size"),
        data.get("colour"),
        data.get("condition"),
        data.get("season"),
        data.get("ageGroup"),
        data.get("image"),
        data.get("description"),
        session["user_id"]
    ))

    db.commit()
    product_id = cursor.lastrowid
    db.close()

    return jsonify({
        "message": "Product added successfully",
        "product_id": product_id
    }), 201


# --------------------------------------------------
# 10. UPDATE A PRODUCT
# --------------------------------------------------

@app.route("/api/products/<int:product_id>", methods=["PUT"])
@login_required
def update_product(product_id):
    data = request.get_json(silent=True) or {}

    allowed_fields = {
        "name": "name",
        "brand": "brand",
        "audience": "audience",
        "category": "category",
        "subcategory": "subcategory",
        "aesthetic": "aesthetic",
        "occasion": "occasion",
        "price": "price",
        "originalPrice": "original_price",
        "size": "size",
        "colour": "colour",
        "condition": "condition",
        "season": "season",
        "ageGroup": "age_group",
        "image": "image",
        "description": "description"
    }

    updates = []
    values = []

    for key, column in allowed_fields.items():
        if key in data:
            updates.append(f"{column} = ?")
            values.append(data[key])

    if not updates:
        return jsonify({"error": "No fields provided to update"}), 400

    if "price" in data:
        try:
            if float(data["price"]) <= 0:
                raise ValueError
        except (ValueError, TypeError):
            return jsonify({"error": "Invalid price"}), 400

    db = get_db()

    product = db.execute(
        "SELECT seller_id FROM products WHERE id = ?",
        (product_id,)
    ).fetchone()

    if not product:
        db.close()
        return jsonify({"error": "Product not found"}), 404

    if product["seller_id"] != session["user_id"]:
        db.close()
        return jsonify({"error": "You cannot edit this product"}), 403

    values.extend([product_id, session["user_id"]])

    db.execute(
        f"UPDATE products SET {', '.join(updates)} WHERE id = ? AND seller_id = ?",
        values
    )

    db.commit()
    db.close()

    return jsonify({"message": "Product updated successfully"})


# --------------------------------------------------
# 11. DELETE A PRODUCT
# --------------------------------------------------

@app.route("/api/products/<int:product_id>", methods=["DELETE"])
@login_required
def delete_product(product_id):
    db = get_db()

    product = db.execute(
        "SELECT seller_id FROM products WHERE id = ?",
        (product_id,)
    ).fetchone()

    if not product:
        db.close()
        return jsonify({"error": "Product not found"}), 404

    if product["seller_id"] != session["user_id"]:
        db.close()
        return jsonify({"error": "You cannot delete this product"}), 403

    db.execute("DELETE FROM cart WHERE product_id = ?", (product_id,))
    db.execute("DELETE FROM products WHERE id = ?", (product_id,))

    db.commit()
    db.close()

    return jsonify({"message": "Product deleted successfully"})


# --------------------------------------------------
# 12. CART - VIEW ITEMS
# --------------------------------------------------

@app.route("/api/cart", methods=["GET"])
@login_required
def get_cart():
    db = get_db()

    items = db.execute("""
        SELECT products.*, cart.quantity,
               (products.price * cart.quantity) AS subtotal
        FROM cart
        JOIN products ON products.id = cart.product_id
        WHERE cart.user_id = ?
    """, (session["user_id"],)).fetchall()

    total = sum(item["subtotal"] for item in items)

    db.close()

    return jsonify({
        "items": [dict(item) for item in items],
        "total": total
    })


# --------------------------------------------------
# 13. ADD ITEMS TO CART
# --------------------------------------------------

@app.route("/api/cart", methods=["POST"])
@login_required
def add_to_cart():
    data = request.get_json(silent=True) or {}

    product_id = data.get("product_id")

    try:
        quantity = int(data.get("quantity", 1))
        if quantity < 1:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({"error": "Quantity must be at least 1"}), 400

    db = get_db()

    product = db.execute(
        "SELECT id FROM products WHERE id = ?",
        (product_id,)
    ).fetchone()

    if not product:
        db.close()
        return jsonify({"error": "Product not found"}), 404

    db.execute("""
        INSERT INTO cart (user_id, product_id, quantity)
        VALUES (?, ?, ?)
        ON CONFLICT(user_id, product_id)
        DO UPDATE SET quantity = quantity + excluded.quantity
    """, (session["user_id"], product_id, quantity))

    db.commit()
    db.close()

    return jsonify({"message": "Product added to cart"}), 201


# --------------------------------------------------
# 14. REMOVE ITEM FROM CART
# --------------------------------------------------

@app.route("/api/cart/<int:product_id>", methods=["DELETE"])
@login_required
def remove_from_cart(product_id):
    db = get_db()

    db.execute(
        "DELETE FROM cart WHERE user_id = ? AND product_id = ?",
        (session["user_id"], product_id)
    )

    db.commit()
    db.close()

    return jsonify({"message": "Item removed from cart"})


# --------------------------------------------------
# 15. PLACE AN ORDER
# --------------------------------------------------

@app.route("/api/orders", methods=["POST"])
@login_required
def place_order():
    db = get_db()

    items = db.execute("""
        SELECT products.id, products.price, cart.quantity
        FROM cart
        JOIN products ON products.id = cart.product_id
        WHERE cart.user_id = ?
    """, (session["user_id"],)).fetchall()

    if not items:
        db.close()
        return jsonify({"error": "Your cart is empty"}), 400

    total = sum(item["price"] * item["quantity"] for item in items)

    cursor = db.execute(
        "INSERT INTO orders (user_id, total) VALUES (?, ?)",
        (session["user_id"], total)
    )

    order_id = cursor.lastrowid

    for item in items:
        db.execute("""
            INSERT INTO order_items (order_id, product_id, quantity, price)
            VALUES (?, ?, ?, ?)
        """, (
            order_id,
            item["id"],
            item["quantity"],
            item["price"]
        ))

    db.execute("DELETE FROM cart WHERE user_id = ?", (session["user_id"],))

    db.commit()
    db.close()

    return jsonify({
        "message": "Order placed successfully",
        "order_id": order_id,
        "total": total,
        "note": "Demo order only. No real payment was processed."
    }), 201


# --------------------------------------------------
# 16. VIEW ORDER HISTORY
# --------------------------------------------------

@app.route("/api/orders", methods=["GET"])
@login_required
def get_orders():
    db = get_db()

    orders = db.execute("""
        SELECT * FROM orders
        WHERE user_id = ?
        ORDER BY created_at DESC
    """, (session["user_id"],)).fetchall()

    result = []

    for order in orders:
        items = db.execute("""
            SELECT order_items.*, products.name, products.image
            FROM order_items
            JOIN products ON products.id = order_items.product_id
            WHERE order_items.order_id = ?
        """, (order["id"],)).fetchall()

        result.append({
            "order": dict(order),
            "items": [dict(item) for item in items]
        })

    db.close()

    return jsonify(result)


# --------------------------------------------------
# 17. SUBMIT AN EXCHANGE REQUEST
# --------------------------------------------------

@app.route("/api/exchanges", methods=["POST"])
@login_required
def create_exchange():
    data = request.get_json(silent=True) or {}

    product_name = data.get("product_name", "").strip()
    description = data.get("description", "").strip()

    if not product_name:
        return jsonify({"error": "Product name is required"}), 400

    db = get_db()

    cursor = db.execute("""
        INSERT INTO exchanges (user_id, product_name, description)
        VALUES (?, ?, ?)
    """, (session["user_id"], product_name, description))

    db.commit()
    exchange_id = cursor.lastrowid
    db.close()

    return jsonify({
        "message": "Exchange request submitted",
        "exchange_id": exchange_id
    }), 201


# --------------------------------------------------
# 18. ADMIN STATISTICS
# --------------------------------------------------

@app.route("/api/admin/stats", methods=["GET"])
def admin_stats():
    db = get_db()

    users = db.execute("SELECT COUNT(*) FROM users").fetchone()[0]
    products = db.execute("SELECT COUNT(*) FROM products").fetchone()[0]
    orders = db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
    exchanges = db.execute("SELECT COUNT(*) FROM exchanges").fetchone()[0]

    revenue = db.execute(
        "SELECT COALESCE(SUM(total), 0) FROM orders"
    ).fetchone()[0]

    db.close()

    return jsonify({
        "total_users": users,
        "total_products": products,
        "total_orders": orders,
        "total_exchanges": exchanges,
        "total_order_value": revenue
    })


# --------------------------------------------------
# 19. START THE APPLICATION
# --------------------------------------------------

if __name__ == "__main__":
    init_db()
    print("ReWear backend is running!")
    print("Website: http://127.0.0.1:5000")
    print("Products API: http://127.0.0.1:5000/api/products")

    app.run(debug=True)
