import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    User,
    LayoutDashboard,
    Calendar,
    History,
    Apple,
    ArrowLeft,
    Bell
} from 'lucide-react';
import './ChildDashboard.css';
import './ChildFeedingDetails.css';

const ChildFeedingDetails = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState('');
    const [childId, setChildId] = useState(1); // Default for demo

    const [formData, setFormData] = useState({
        name: '',
        age: '',
        date: new Date().toISOString().split('T')[0],
        feedingType: [],
        feedingTime: [],
        foodSelection: [],
        otherFood: '',
        portionSize: '',
        babyReaction: '',
        notes: ''
    });

    useEffect(() => {
        // Fetch Child Info for the top headers
        axios.get('http://localhost:8080/api/v1/children')
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const fetchedChild = res.data[0];
                    const childRec = fetchedChild.childRecord;
                    setChildId(fetchedChild.id);
                    setFormData(prev => ({
                        ...prev,
                        name: childRec?.name || 'Example Child',
                        age: childRec?.dob ? (new Date().getFullYear() - new Date(childRec.dob).getFullYear()).toString() : ''
                    }));
                }
            })
            .catch(err => console.error(err));
    }, []);

    const handleTextChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleArrayToggle = (category, value) => {
        setFormData(prev => {
            const arr = prev[category];
            if (arr.includes(value)) {
                return { ...prev, [category]: arr.filter(item => item !== value) };
            } else {
                return { ...prev, [category]: [...arr, value] };
            }
        });
    };

    const handleRadioChange = (category, value) => {
        setFormData({ ...formData, [category]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg('');

        let finalFood = formData.foodSelection.join(', ');
        if (formData.foodSelection.includes('Other') && formData.otherFood) {
            finalFood += ` (${formData.otherFood})`;
        }

        const payload = {
            name: formData.name,
            age: formData.age,
            date: formData.date,
            feedingType: formData.feedingType.join(', '),
            feedingTime: formData.feedingTime.join(', '),
            foodSelection: finalFood,
            portionSize: formData.portionSize,
            babyReaction: formData.babyReaction,
            notes: formData.notes
        };

        try {
            await axios.post(`http://localhost:8080/api/v1/feeding-logs/child/${childId}`, payload);
            setMsg('Child Feeding Log successfully registered!');
            setTimeout(() => {
                navigate('/api/v1/childDashboard');
            }, 2500);
        } catch (err) {
            console.error(err);
            setMsg('Failed to save feeding log. ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="child-feeding-container">
            {/* Sidebar */}
            <div className="sidebar" style={{ backgroundColor: '#8bbdc2' }}>
                <div className="sidebar-avatar">
                    <User />
                </div>

                <div className="nav-item" onClick={() => navigate('/api/v1/childDashboard')}>
                    <LayoutDashboard /> Dashboard
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/bookAppointment')}>
                    <Calendar /> Book Appointments
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/motherDashborad')}>
                    <History /> Appointment History
                </div>
                <div className="nav-item active">
                    <Apple /> Nutrition Guidance
                </div>
            </div>

            {/* Main Content */}
            <div className="feeding-main-content">
                <div className="feeding-header">
                    <h1>Welcome, User</h1>
                    <div className="feeding-header-icons">
                        <button className="icon-btn" aria-label="Notifications">
                            <Bell />
                        </button>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="details-header">Child Feeding Log</div>

                <form className="feeding-form" onSubmit={handleSubmit}>
                    <p className="form-group-label" style={{ marginBottom: '1rem' }}>Enter Child Details:</p>
                    <div className="top-inputs">
                        <div>
                            <label className="form-group-label">Name</label>
                            <input type="text" className="custom-input" name="name" value={formData.name} onChange={handleTextChange} placeholder="Name" required />
                        </div>
                        <div>
                            <label className="form-group-label">Age</label>
                            <input type="text" className="custom-input" name="age" value={formData.age} onChange={handleTextChange} placeholder="Age" required />
                        </div>
                        <div>
                            <label className="form-group-label">Date</label>
                            <input type="date" className="custom-input" name="date" value={formData.date} onChange={handleTextChange} required />
                        </div>
                    </div>

                    <div className="checkbox-group-title">Feeding Type Selection</div>
                    <div className="checkbox-list">
                        {['Breastfeeding', 'Solid/ Complementary Foods', 'Formula Milk'].map(item => (
                            <label key={item} className="checkbox-item">
                                <input type="checkbox" checked={formData.feedingType.includes(item)} onChange={() => handleArrayToggle('feedingType', item)} /> {item}
                            </label>
                        ))}
                    </div>

                    <div className="checkbox-group-title">Feeding Time</div>
                    <div className="checkbox-list">
                        {['Morning', 'Afternoon', 'Evening', 'Night'].map(item => (
                            <label key={item} className="checkbox-item">
                                <input type="checkbox" checked={formData.feedingTime.includes(item)} onChange={() => handleArrayToggle('feedingTime', item)} /> {item}
                            </label>
                        ))}
                    </div>

                    <div className="checkbox-group-title">Food Selection</div>
                    <div className="checkbox-list">
                        {['Rice and other curries', 'Rice porridge', 'Mashed banana', 'Vegetable Mash', 'Egg Yolk', 'Fish Mash', 'Potato Mash', 'Other'].map(item => (
                            <label key={item} className="checkbox-item">
                                <input type="checkbox" checked={formData.foodSelection.includes(item)} onChange={() => handleArrayToggle('foodSelection', item)} /> {item}
                            </label>
                        ))}
                        {formData.foodSelection.includes('Other') && (
                            <input type="text" className="other-input" name="otherFood" value={formData.otherFood} onChange={handleTextChange} placeholder="Enter the food" />
                        )}
                    </div>

                    <div className="checkbox-group-title">Portion Size</div>
                    <div className="checkbox-list">
                        {['Small', 'Medium', 'Full Meal'].map(item => (
                            <label key={item} className="checkbox-item">
                                <input type="checkbox" checked={formData.portionSize === item} onChange={() => handleRadioChange('portionSize', item)} /> {item}
                            </label>
                        ))}
                    </div>

                    <div className="checkbox-group-title">Baby Reaction</div>
                    <div className="checkbox-list">
                        {['Ate well', 'Ate a little', 'Refused food', 'Vomited'].map(item => (
                            <label key={item} className="checkbox-item">
                                <input type="checkbox" checked={formData.babyReaction === item} onChange={() => handleRadioChange('babyReaction', item)} /> {item}
                            </label>
                        ))}
                    </div>

                    <div className="checkbox-group-title">Notes</div>
                    <textarea className="notes-input" name="notes" value={formData.notes} onChange={handleTextChange} placeholder="Enter any notes"></textarea>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        Submit
                    </button>
                    {msg && <div className="success-message">{msg}</div>}
                </form>
            </div>
        </div>
    );
};

export default ChildFeedingDetails;
