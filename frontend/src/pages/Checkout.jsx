import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import paymentService from '../services/paymentService';
import bookingService from '../services/bookingService';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';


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
                return_url: window.location.origin + '/dashboard',
            },
            redirect: 'if_required',
        });

        if (error) {
            setMessage(error.message);
            setIsProcessing(false);
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {

            try {
                const bookingResponse = await bookingService.createBooking({
                    userId: localStorage.getItem('userId'),
                    workshopId: workshop.id,
                });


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
    const [error, setError] = useState(null);

    useEffect(() => {

        if (selectedWorkshop) {
            api.post('/payments/create-intent', { amount: selectedWorkshop.price })
                .then(res => setClientSecret(res.data.clientSecret))
                .catch(err => {
                    console.error(err);
                    setError('Failed to load checkout details. Please check if the backend is running and configured.');
                });
        }
    }, [selectedWorkshop]);

    if (!selectedWorkshop) return <div>No workshop selected.</div>;

    return (
        <div>
            <h2>Checkout: {selectedWorkshop.title}</h2>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            {!clientSecret && !error && <div>Loading payment details...</div>}
            {clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <CheckoutForm workshop={selectedWorkshop} />
                </Elements>
            )}
        </div>
    );
};

export default Checkout;
