import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    User,
    LayoutDashboard,
    Calendar,
    History,
    Apple,
    Syringe,
    ArrowLeft,
    Bell,
    ChevronLeft,
    ChevronRight,
    CheckSquare,
    Square
} from 'lucide-react';
import './MotherDashboard.css';
import './BookAppointments.css';

const BookAppointments = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("User");
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctorId, setSelectedDoctorId] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        symptoms: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        // Fetch Mother info to get Name
        axios.get('http://localhost:8080/api/v1/mothers/1')
            .then(res => {
                if (res.data?.user?.name) {
                    setUserName(res.data.user.name);
                    setFormData(prev => ({ ...prev, name: res.data.user.name }));
                }
            })
            .catch(err => console.error("Could not load mother"));

        // Fetch available doctors
        axios.get('http://localhost:8080/api/v1/doctors')
            .then(res => {
                setDoctors(res.data);
            })
            .catch(err => {
                console.error("Could not load doctors", err);
                setDoctors([
                    { eld: 1, specialization: 'Gynecologist', healthCareWorker: { user: { name: 'Dr. Jane Smith' } } },
                    { eld: 2, specialization: 'Pediatrician', healthCareWorker: { user: { name: 'Dr. John Doe' } } }
                ]);
            });
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDoctorSelect = (id) => {
        setSelectedDoctorId(id);
    };

    const handleBook = async () => {
        if (!selectedDoctorId) {
            alert("Please select a doctor first.");
            return;
        }

        setIsSubmitting(true);
        setSuccessMsg('');

        const appointmentPayload = {
            status: "Upcoming",
            scheduleDate: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(),
            purpose: formData.symptoms || 'Checkup',
            mother: { id: 1 },
            doctor: { eld: selectedDoctorId }
        };

        try {
            await axios.post('http://localhost:8080/api/v1/appointments', appointmentPayload);
            setSuccessMsg("Appointment successfully booked!");
            setFormData({ name: userName, surname: '', symptoms: '', message: '' });
            setSelectedDoctorId(null);
        } catch (err) {
            console.error(err);
            alert("Failed to book appointment.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Render dummy calendar days
    const renderCalendarDays = () => {
        const days = [];
        const headers = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

        headers.forEach(h => {
            days.push(<div key={h} className="calendar-day-header">{h}</div>);
        });

        days.push(<div key="b1" className="calendar-day"></div>);
        days.push(<div key="b2" className="calendar-day"></div>);

        for (let i = 1; i <= 30; i++) {
            const isActive = i === 9 || i === 13;
            days.push(
                <div key={i} className={`calendar-day ${isActive ? 'active' : ''}`}>
                    {i}
                </div>
            );
        }

        for (let i = 1; i <= 4; i++) {
            days.push(<div key={`n${i}`} className="calendar-day muted">{i}</div>);
        }

        return days;
    };

    return (
        <div className="book-appointments-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-avatar">
                    <User />
                </div>

                <div className="nav-item" onClick={() => navigate('/api/v1/motherDashborad')}>
                    <LayoutDashboard /> Dashboard
                </div>
                <div className="nav-item active">
                    <Calendar /> Book Appointments
                </div>
                <div className="nav-item">
                    <History /> Appointment History
                </div>
                <div className="nav-item">
                    <Apple /> Nutrition Guidance
                </div>
                <div className="nav-item">
                    <Syringe /> Vaccination Scheduler
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <div className="header">
                    <h1>Welcome, {userName}</h1>
                    <div className="header-icons">
                        <button className="icon-btn back-btn" aria-label="Go Back" onClick={() => navigate('/api/v1/motherDashborad')}>
                            <ArrowLeft />
                        </button>
                        <button className="icon-btn" aria-label="Notifications">
                            <Bell />
                        </button>
                    </div>
                </div>

                <div className="section-title">
                    Book Appointments
                </div>

                <div className="location-date-row">
                    <div className="location-col">
                        <h3>Select Location</h3>
                        <div className="map-placeholder"></div>
                    </div>
                    <div className="date-col">
                        <h3>Select Date</h3>
                        <div className="calendar-box" style={{ width: '100%', minHeight: 'auto' }}>
                            <div className="calendar-header">
                                <ChevronLeft size={16} style={{ cursor: 'pointer' }} />
                                <div className="calendar-selects">
                                    <select defaultValue="Sep">
                                        <option value="Sep">Sep</option>
                                    </select>
                                    <select defaultValue="2025">
                                        <option value="2025">2025</option>
                                    </select>
                                </div>
                                <ChevronRight size={16} style={{ cursor: 'pointer' }} />
                            </div>
                            <div className="calendar-grid">
                                {renderCalendarDays()}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="section-title">
                    Available Doctors
                </div>

                <div className="doctors-grid">
                    {doctors.map((doc, idx) => {
                        const isSelected = selectedDoctorId === doc.eld;
                        const docName = doc.healthCareWorker?.user?.name || `Doctor ${doc.eld}`;
                        return (
                            <div
                                key={idx}
                                className={`doctor-card ${isSelected ? 'selected' : ''}`}
                                onClick={() => handleDoctorSelect(doc.eld)}
                            >
                                <div className="doctor-info">
                                    <div className="doctor-dot"></div>
                                    <span className="doctor-name">{docName} ({doc.specialization})</span>
                                </div>
                                {isSelected ? <CheckSquare size={18} color="#1ba5aa" /> : <Square size={18} color="#1ba5aa" />}
                            </div>
                        )
                    })}
                </div>

                <div className="section-title">
                    Enter Your Details
                </div>

                <div className="form-card">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" placeholder="Value" value={formData.name} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Surname</label>
                        <input type="text" name="surname" placeholder="Value" value={formData.surname} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Symptoms</label>
                        <input type="text" name="symptoms" placeholder="Value" value={formData.symptoms} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea name="message" placeholder="Value" value={formData.message} onChange={handleChange}></textarea>
                    </div>
                </div>

                <button
                    className="book-now-btn"
                    onClick={handleBook}
                    disabled={isSubmitting}
                >
                    Book Now
                </button>
                {successMsg && <div className="success-message">{successMsg}</div>}

            </div>
        </div>
    );
};

export default BookAppointments;
