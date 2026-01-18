import React, { useState, useEffect } from 'react';
import workshopService from '../../services/workshopService';

const ManageWorkshops = () => {
    const [workshops, setWorkshops] = useState([]);
    const [newWorkshop, setNewWorkshop] = useState({ title: '', description: '', price: '', date: '', imageUrl: '' });

    useEffect(() => {
        loadWorkshops();
    }, []);

    const loadWorkshops = async () => {
        const res = await workshopService.getAllWorkshops();
        setWorkshops(res.data);
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        await workshopService.createWorkshop(newWorkshop);
        setNewWorkshop({ title: '', description: '', price: '', date: '', imageUrl: '' });
        loadWorkshops();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await workshopService.deleteWorkshop(id);
            loadWorkshops();
        }
    };

    return (
        <div>
            <h2>Manage Workshops</h2>

            <div className="card">
                <h3>Add Workshop</h3>
                <form onSubmit={handleCreate}>
                    <input className="input" placeholder="Title" value={newWorkshop.title} onChange={e => setNewWorkshop({ ...newWorkshop, title: e.target.value })} required />
                    <textarea className="input" placeholder="Description" value={newWorkshop.description} onChange={e => setNewWorkshop({ ...newWorkshop, description: e.target.value })} required />
                    <input className="input" type="number" placeholder="Price" value={newWorkshop.price} onChange={e => setNewWorkshop({ ...newWorkshop, price: e.target.value })} required />
                    <input className="input" type="datetime-local" value={newWorkshop.date} onChange={e => setNewWorkshop({ ...newWorkshop, date: e.target.value })} required />
                    <input className="input" placeholder="Image URL" value={newWorkshop.imageUrl} onChange={e => setNewWorkshop({ ...newWorkshop, imageUrl: e.target.value })} />
                    <button className="btn">Create</button>
                </form>
            </div>

            <div style={{ marginTop: '40px' }}>
                <h3>Existing Workshops</h3>
                {workshops.map(w => (
                    <div key={w.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{w.title} - ${w.price}</span>
                        <button className="btn" style={{ backgroundColor: 'black', color: 'white', border: '1px solid white' }} onClick={() => handleDelete(w.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageWorkshops;
