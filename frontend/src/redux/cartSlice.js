import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        selectedWorkshop: null,
    },
    reducers: {
        addToCart: (state, action) => {
            state.selectedWorkshop = action.payload; // Single item as per requirements implied "Book a workshop"
        },
        clearCart: (state) => {
            state.selectedWorkshop = null;
        },
    },
});

export const { addToCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
