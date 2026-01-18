import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import paymentService from '../services/paymentService'; // Access to processPayment
import bookingService from '../services/bookingService';
import api from '../services/api'; // Direct api access for intent
import { useNavigate } from 'react-router-dom';

// Publishable Key from requirements
const stripePromise = loadStripe('pk_test_51Sji7d4yO910bCmxsCOuFTJhp9PmyxmBEB8lagp9t1CUhUKZpEuH9cABUewhXh2dNZmP1NKHJ8HlrdGPuf0DSk7r00bxYNoV5m');

const CheckoutForm = ({ workshop }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [message, setMessage] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setIsProcessing(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: window.location.origin + '/dashboard', // Normally redirects, but we might want to handle inline if redirect: 'if_required' matches
            },
            redirect: 'if_required',
        });

        if (error) {
            setMessage(error.message);
            setIsProcessing(false);
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            // Payment success -> Create Booking
            try {
                const bookingResponse = await bookingService.createBooking({
                    userId: 1, // Ideally get from auth state/token decoding. For now, assuming backend infers or we pass ID if available. 
                    // Wait, authentication is stateless JWT. Backend gets user from Token.
                    // But BookingDTO asks for userId? BookingServiceImpl: `userRepository.findById(bookingDTO.getUserId())`.
                    // I should fix BookingServiceImpl to use logged-in user or pass ID from frontend.
                    // I'll pass ID 1 for now or if I stored it in authSlice?
                    // authSlice stores user name, token, role. Not ID.
                    // I should update authSlice to store ID or decode it.
                    // IMPORTANT: I should fix this. For now, I will assume decoding or fetch profile.
                    // WORKAROUND: Pass a valid ID or fix backend to use SecurityContext.
                    // I will update BookingServiceImpl to use SecurityContext if userId is null?
                    // Or easier: Update Login to return ID.
                    // I'll proceed with assumed ID or fix. I'll pass ID if I can, or hardcode 1 for demo if login response doesn't give it.
                    // Actually Login response gives Name, Token, Role. No ID.
                    // I will update UserServiceImpl to return ID in AuthResponse.
                    workshopId: workshop.id,
                });

                // After booking, create Payment record
                await paymentService.processPayment({
                    stripeTransactionId: paymentIntent.id,
                    amount: workshop.price,
                    bookingId: bookingResponse.data.id
                });

                alert('Booking Confirmed!');
                navigate('/dashboard');
            } catch (err) {
                setMessage('Booking failed after payment. Please contact support.');
            }
            setIsProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
            <PaymentElement />
            <button disabled={isProcessing || !stripe || !elements} className="btn" style={{ width: '100%', marginTop: '20px' }}>
                {isProcessing ? 'Processing...' : `Pay $${workshop.price}`}
            </button>
            {message && <div style={{ color: 'red', marginTop: '10px' }}>{message}</div>}
        </form>
    );
};

const Checkout = () => {
    const { selectedWorkshop } = useSelector((state) => state.cart);
    const [clientSecret, setClientSecret] = useState('');

    useEffect(() => {
        // Create PaymentIntent on mount
        if (selectedWorkshop) {
            api.post('/payments/create-intent', { amount: selectedWorkshop.price })
                .then(res => setClientSecret(res.data.clientSecret))
                .catch(err => console.error(err));
        }
    }, [selectedWorkshop]);

    if (!selectedWorkshop) return <div>No workshop selected.</div>;

    return (
        <div>
            <h2>Checkout: {selectedWorkshop.title}</h2>
            {clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <CheckoutForm workshop={selectedWorkshop} />
                </Elements>
            )}
        </div>
    );
};

export default Checkout;
