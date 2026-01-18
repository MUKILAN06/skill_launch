import React, { useEffect, useState } from 'react';
import workshopService from '../services/workshopService';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

const Workshops = () => {
    const [workshops, setWorkshops] = useState([]);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const fetchMoreWorkshops = async (pageNumber) => {
        if (loading) return;
        setLoading(true);
        try {
            const response = await workshopService.getWorkshopsPaginated(pageNumber, 5); // Fetch 5 at a time
            const newWorkshops = response.data.content; // Spring Data 'Page' object has 'content'

            if (newWorkshops.length === 0) {
                setHasMore(false);
            } else {
                setWorkshops(prev => [...prev, ...newWorkshops]);
                // Check if last page
                if (response.data.last) {
                    setHasMore(false);
                }
            }
        } catch (err) {
            console.error("Failed to fetch workshops", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMoreWorkshops(0);
        // eslint-disable-next-line
    }, []);

    const handleScroll = () => {
        if (window.innerHeight + document.documentElement.scrollTop + 1 >= document.documentElement.scrollHeight) {
            if (hasMore && !loading) {
                setPage(prev => {
                    const nextPage = prev + 1;
                    fetchMoreWorkshops(nextPage);
                    return nextPage;
                });
            }
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
        // eslint-disable-next-line
    }, [hasMore, loading]); // Re-bind when state changes to capture latest values

    const handleBook = (workshop) => {
        dispatch(addToCart(workshop));
        navigate('/checkout');
    };

    return (
        <div>
            <h2 style={{ borderBottom: '1px solid black', paddingBottom: '10px' }}>Available Workshops</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginTop: '20px', paddingBottom: '50px' }}>
                {workshops.map((workshop) => (
                    <div key={workshop.id} className="card">
                        {workshop.imageUrl && <img src={workshop.imageUrl} alt={workshop.title} style={{ width: '100%', height: '200px', objectFit: 'cover', filter: 'grayscale(100%)' }} />}
                        <h3>{workshop.title}</h3>
                        <p>{workshop.description}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>${workshop.price}</span>
                            <button
                                className="btn"
                                onClick={() => handleBook(workshop)}
                            >
                                Book Now
                            </button>
                        </div>
                    </div>
                ))}

            </div>
            {loading && <p style={{ textAlign: 'center', fontWeight: 'bold' }}>Loading more workshops...</p>}
            {!hasMore && workshops.length > 0 && <p style={{ textAlign: 'center' }}>No more workshops to load.</p>}
            {workshops.length === 0 && !loading && <p>No workshops available at the moment.</p>}
        </div>
    );
};

export default Workshops;
