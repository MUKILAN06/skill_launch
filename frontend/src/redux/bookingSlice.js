import { createSlice } from '@reduxjs/toolkit';

const bookingSlice = createSlice({
    name: 'booking',
    initialState: {
        bookings: [],
        status: 'idle', // idle, loading, succeeded, failed
        error: null,
    },
    reducers: {
        setBookings: (state, action) => {
            state.bookings = action.payload;
        },
        addBooking: (state, action) => {
            state.bookings.push(action.payload);
        },
    },
});

export const { setBookings, addBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
