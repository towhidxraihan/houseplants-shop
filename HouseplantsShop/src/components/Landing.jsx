import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="landing">
      <div className="landing-overlay">
        <h1>GreenHome by TR</h1>
        <p>We bring greenery into your home, healthy houseplants selected with care.</p>
        <button className="btn" onClick={() => navigate('/products')}>Get Started</button>
      </div>
    </div>
  );
}