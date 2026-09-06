from flask import Flask, render_template, request, jsonify, Response
import json
import os
import uuid
from datetime import datetime

app = Flask(__name__)

DATA_DIR = os.path.join(app.root_path, 'data')
PRODUCTS_FILE = os.path.join(DATA_DIR, 'products.json')
ORDERS_FILE = os.path.join(DATA_DIR, 'orders.json')

def read_json(filepath):
    if not os.path.exists(filepath): return []
    try:
        with open(filepath, 'r', encoding='utf-8') as f: return json.load(f)
    except json.JSONDecodeError: return []

def write_json(filepath, data):
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    with open(filepath, 'w', encoding='utf-8') as f: json.dump(data, f, indent=4)

def append_json(filepath, new_item):
    data = read_json(filepath)
    if isinstance(data, list):
        data.append(new_item)
        write_json(filepath, data)



@app.route('/')
def index():
    products = read_json(PRODUCTS_FILE)
    return render_template('index.html', products=products)

@app.route('/men')
def men():
    products = read_json(PRODUCTS_FILE)
    return render_template('men.html', products=products)

@app.route('/women')
def women():
    products = read_json(PRODUCTS_FILE)
    return render_template('women.html', products=products)

@app.route('/unisex')
def unisex():
    products = read_json(PRODUCTS_FILE)
    return render_template('unisex.html', products=products)

@app.route('/collection/<category_name>')
def collection(category_name):
    products = read_json(PRODUCTS_FILE)
    return render_template('collection.html', category=category_name, products=products)

@app.route('/about')
def about():
    products = read_json(PRODUCTS_FILE)
    return render_template('about.html', products=products)

@app.route('/api/products')
def api_products():
    return jsonify(read_json(PRODUCTS_FILE))

@app.route('/product/<product_id>')
def product(product_id):
    products = read_json(PRODUCTS_FILE)
    product_data = next((p for p in products if str(p.get('id')) == str(product_id)), None)
    if not product_data:
        return "Product not found", 404
    return render_template('product.html', product=product_data, products=products)

@app.route('/checkout', methods=['GET'])
def checkout():
    products = read_json(PRODUCTS_FILE)
    return render_template('checkout.html', products=products)

@app.route('/api/place-order', methods=['POST'])
def place_order():
    if request.is_json:
        order_data = request.get_json()
    else:
        order_data = request.form.to_dict()
    
    order_data['order_id'] = str(uuid.uuid4())
    order_data['timestamp'] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    append_json(ORDERS_FILE, order_data)
    
    return jsonify({"status": "success", "message": "Order placed successfully", "order_id": order_data['order_id']}), 201


if __name__ == '__main__':
    if not os.path.exists(ORDERS_FILE): write_json(ORDERS_FILE, [])
    app.run(debug=True, port=5000)
