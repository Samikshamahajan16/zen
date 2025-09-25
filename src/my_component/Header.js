import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header(props) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light header">
      <div className="container-fluid">
        <Link className="navbar-brand zen-brand" to="/">
          {props.title}
        </Link>
       
        <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
          <div className="auth-buttons">
            <Link to="/login">
              <button type="button" className="btn btn-outline-info mx-2">Login</button>
            </Link>
            <Link to="/sign_up">
              <button type="button" className="btn btn-outline-info mx-2">Sign Up</button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
