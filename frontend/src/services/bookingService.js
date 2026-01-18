import api from './api';

const createBooking = (bookingData) => {
    return api.post('/bookings', bookingData);
};

const getUserBookings = (userId) => {
    return api.get(`/bookings/user/${userId}`);
};

const bookingService = {
    createBooking,
    getUserBookings,
};

export default bookingService;
