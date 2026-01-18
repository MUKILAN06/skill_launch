import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    token: localStorage.getItem('token') || null,
    role: null,
    isAuthenticated: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload.name;
            state.token = action.payload.token;
            state.role = action.payload.role;
            state.id = action.payload.userId;
            state.email = action.payload.email; // Store email
            state.isAuthenticated = true;
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('userId', action.payload.userId);
            localStorage.setItem('email', action.payload.email); // Persist email
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.role = null;
            state.id = null;
            state.email = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('userId');
            localStorage.removeItem('email');
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
