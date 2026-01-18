import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div>
            <h2>Admin Dashboard</h2>
            <div className="card">
                <h3>Manage Workshops</h3>
                <p>Create, update, or remove workshops.</p>
                <Link to="/admin/workshops" className="btn" style={{ textDecoration: 'none', display: 'inline-block' }}>Go to Workshops</Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
