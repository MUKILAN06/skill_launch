import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const Unauthorized = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLoginAsAdmin = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1 style={{ color: 'red', fontSize: '3rem' }}>Unauthorized Access</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>You do not have permission to view this page.</p>
            <button
                onClick={handleLoginAsAdmin}
                className="btn"
                style={{ backgroundColor: 'black', color: 'white', padding: '10px 20px', fontSize: '1rem' }}
            >
                Login as Admin
            </button>
        </div>
    );
};

export default Unauthorized;
