import api from './api';

const signup = (userData) => {
    return api.post('/auth/signup', userData);
};

const login = (credentials) => {
    return api.post('/auth/login', credentials);
};

const authService = {
    signup,
    login,
};

export default authService;
