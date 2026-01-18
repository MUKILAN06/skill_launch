import api from './api';

const processPayment = (paymentData) => {
    return api.post('/payments', paymentData);
};

const paymentService = {
    processPayment,
};

export default paymentService;
