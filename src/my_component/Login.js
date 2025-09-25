import React, { useState } from 'react';
import './Login.css';
import Header from './Header.js';
export default function Login() {

    <Header/>
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Handle login logic here (e.g., validate inputs, authenticate)
        alert('Login successful!');
    };

    return (
        <div className="login-container">
            <h2>Welcome Back to Zen App</h2>
            <p>Please log in to continue to your mood tracker and stress management tools</p>
            <form onSubmit={handleLogin} className="login-form">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />
                
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                />
                
                <button type="submit" className="login-button">Log In</button>
            </form>
            <p className="register-link">Don't have an account? <a href="/sign_up">Sign Up</a></p>
        </div>
    );
}
