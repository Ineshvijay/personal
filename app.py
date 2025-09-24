from flask import Flask, render_template, request, redirect, url_for
import sqlite3

app = Flask(__name__)

def init_db():
    conn = sqlite3.connect('users.db')
    conn.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            name TEXT,
            email TEXT,
            password TEXT
        )
    ''')
    conn.close()

@app.route('/')
def index():
    return "Welcome to AI Study Notes! Visit /signup to register."

@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        password = request.form['password']
        
        conn = sqlite3.connect('users.db')
        conn.execute('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', (name, email, password))
        conn.commit()
        conn.close()
        
        return redirect(url_for('dashboard', user_email=email))
    
    return render_template('Signup.html')

@app.route('/dashboard')
def dashboard():
    user_email = request.args.get('user_email')
    conn = sqlite3.connect('users.db')
    cursor = conn.execute('SELECT name, email FROM users WHERE email = ?', (user_email,))
    user = cursor.fetchone()
    conn.close()
    
    if user:
        return render_template('dashboard.html', user=user)
    return "User not found!", 404

if __name__ == '__main__':
    init_db()
    app.run(debug=True)
