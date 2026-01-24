import React, { useEffect, useState } from 'react';
import bookingService from '../services/bookingService';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice';


const Dashboard = () => {
    const [bookings, setBookings] = useState([]);
    const { user, email } = useSelector((state) => state.auth);
    const userId = localStorage.getItem('userId');
    const storedEmail = localStorage.getItem('email');


    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        console.log("Dashboard: userId from localStorage:", userId);
        if (userId) {
            bookingService.getUserBookings(userId)
                .then(res => {
                    console.log("Dashboard: Bookings fetched:", res.data);
                    setBookings(res.data);
                })
                .catch(err => console.error("Failed to fetch bookings", err));
        } else {
            console.warn("Dashboard: No userId found in localStorage");
        }
    }, [userId]);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>My Dashboard</h2>
                <button onClick={handleLogout} className="btn" style={{ backgroundColor: 'black', color: 'white' }}>Logout</button>
            </div>

            <div className="card" style={{ marginBottom: '30px' }}>
                <h3>Profile</h3>

                <p><strong>Name:</strong> {user || 'User'}</p>
                <p><strong>Email:</strong> {email || storedEmail || 'Not available'}</p>
            </div>

            <h3>My Webinar Details</h3>
            <div style={{ display: 'grid', gap: '20px' }}>
                {bookings.length > 0 ? bookings.map(b => (
                    <div key={b.id} className="card">
                        <h4>{b.workshop.title}</h4>
                        <p>{b.workshop.description}</p>
                        <hr style={{ margin: '10px 0' }} />
                        <p><strong>Date:</strong> {new Date(b.bookingDate).toLocaleDateString()}</p>
                        <p><strong>Status:</strong> {b.status}</p>
                        <p><strong>Workshop Price:</strong> ${b.workshop.price}</p>
                    </div>
                )) : <p>You have not booked any webinars yet.</p>}
            </div>
        </div>
    );
};

export default Dashboard;
