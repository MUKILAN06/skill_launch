import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Workshops from './pages/Workshops';
import Checkout from './pages/Checkout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ManageWorkshops = lazy(() => import('./pages/admin/ManageWorkshops'));

const ProtectedRoute = ({ children, roleRequired }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <Router>
      <div className="container">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid black', paddingBottom: '20px' }}>
          <h1>SkillLaunch</h1>
          <nav>
            <a href="/workshops" style={{ marginRight: '20px', color: 'black', textDecoration: 'none' }}>Workshops</a>
            <a href="/dashboard" style={{ marginRight: '20px', color: 'black', textDecoration: 'none' }}>Dashboard</a>
            {
              !localStorage.getItem('token') && <a href="/" style={{ color: 'black', textDecoration: 'none' }}>Login</a>
            }
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/workshops" element={<Workshops />} />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Suspense fallback={<div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Dashboard...</div>}>
                <Dashboard />
              </Suspense>
            </ProtectedRoute>
          } />

          <Route path="/checkout" element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          } />


          <Route path="/admin" element={
            <ProtectedRoute roleRequired="ADMIN">
              <Suspense fallback={<div>Loading Admin...</div>}>
                <AdminDashboard />
              </Suspense>
            </ProtectedRoute>
          } />
          <Route path="/admin/workshops" element={
            <ProtectedRoute roleRequired="ADMIN">
              <Suspense fallback={<div>Loading Admin...</div>}>
                <ManageWorkshops />
              </Suspense>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
