import api from './api';

const getAllWorkshops = () => {
    return api.get('/workshops');
};

const getWorkshopsPaginated = (page, size) => {
    return api.get(`/workshops/paginated?page=${page}&size=${size}`);
};

const getWorkshopById = (id) => {
    return api.get(`/workshops/${id}`);
};

const createWorkshop = (workshopData) => {
    return api.post('/workshops', workshopData);
};

const deleteWorkshop = (id) => {
    return api.delete(`/workshops/${id}`);
};

const workshopService = {
    getAllWorkshops,
    getWorkshopsPaginated,
    getWorkshopById,
    createWorkshop,
    deleteWorkshop,
};

export default workshopService;
