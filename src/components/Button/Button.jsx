import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

export const Button = ({ to = '/', children, onClick, className = '' }) => {
  const content = (
    <span className="button-inner">
      <svg
        className="button-icon rocket-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-3.05 11a22.35 22.35 0 0 1-3.95 2z" />
        <path d="M9 12l-5 5" />
        <path d="M15 9l5-5" />
      </svg>
      <span className="button-text">{children || 'GO TO MAIN SITE'}</span>
      <svg
        className="button-arrow"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={`glass-button ${className}`} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={`glass-button ${className}`} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;
