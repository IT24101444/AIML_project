import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    User,
    LayoutDashboard,
    Calendar,
    History,
    AlertCircle,
    BarChart,
    Users,
    ArrowLeft,
    Bell,
    ChevronLeft,
    ChevronRight,
    CheckSquare,
    Square
} from 'lucide-react';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fallbackDoctor = {
        name: 'Dr. Jane Smith',
        hospital: 'Colombo General Hospital',
        license: '123456789',
        speciality: 'Gynecologist',
        about: 'Dedicated pediatrician with over 10 years of experience in child behavioral psychology and early development.',
    };

    useEffect(() => {
        // Assuming Doctor ID 1 for demo purposes
        axios.get('http://localhost:8080/api/v1/doctors/1')
            .then(res => {
                const docData = res.data;
                setDoctor({
                    name: docData?.healthCareWorker?.user?.name || fallbackDoctor.name,
                    hospital: docData?.healthCareWorker?.workplace || fallbackDoctor.hospital,
                    license: docData?.licenseNo || fallbackDoctor.license,
                    speciality: docData?.specialization || fallbackDoctor.speciality,
                    about: fallbackDoctor.about
                });

                // Fetch doctor appointments
                return axios.get('http://localhost:8080/api/v1/appointments/doctor/1/upcoming');
            })
            .then(appRes => {
                if (appRes && appRes.data) {
                    setAppointments(appRes.data);
                }
            })
            .catch(err => {
                console.error("Could not load doctor data");
                setDoctor(fallbackDoctor);
                // set dummy appointments
                setAppointments([
                    { aId: 101, mother: { user: { name: "Jane Silva" } }, status: "Upcoming", purpose: "Routine checkup" }
                ]);
            })
            .finally(() => setLoading(false));
    }, []);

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

    if (loading) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
    }

    const docData = doctor || fallbackDoctor;

    return (
        <div className="doctor-dashboard-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-avatar">
                    <User />
                </div>

                <div className="nav-item active">
                    <LayoutDashboard /> Dashboard
                </div>
                <div className="nav-item">
                    <Calendar /> Book Appointments
                </div>
                <div className="nav-item">
                    <History /> Appointment History
                </div>
                <div className="nav-item">
                    <AlertCircle /> Emergency
                </div>
                <div className="nav-item">
                    <BarChart /> Analytics
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/createMidwife')}>
                    <Users /> Manage midwifes
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <div className="header">
                    <h1>Welcome, {docData.name}</h1>
                    <div className="header-icons">
                        <button className="icon-btn back-btn" aria-label="Go Back" onClick={() => navigate('/api/v1/motherDashborad')}>
                            <ArrowLeft />
                        </button>
                        <button className="icon-btn" aria-label="Notifications">
                            <Bell />
                        </button>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="details-header">Doctor Details</div>

                <div className="details-section">
                    <div className="doctor-details-grid">
                        <div className="detail-row">
                            <span className="detail-label">Hospital</span>
                            <span className="detail-value">{docData.hospital}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Name</span>
                            <span className="detail-value">{docData.name}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">License number</span>
                            <span className="detail-value">{docData.license}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Speciality</span>
                            <span className="detail-value">{docData.speciality}</span>
                        </div>
                    </div>

                    <div className="info-box">
                        {docData.about}
                    </div>
                </div>

                <div className="section-title">
                    Upcoming appointments
                </div>

                <div className="calendar-box" style={{ maxWidth: '400px', marginBottom: '3rem' }}>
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

                <div className="section-title">
                    Patient Messages
                </div>

                <div className="messages-box">
                    {appointments && appointments.length > 0 ? (
                        appointments.map((app, idx) => (
                            <div key={idx} className="message-card">
                                <div className="message-info">
                                    <div className="message-dot"></div>
                                    <span className="message-text">Message {idx + 1}, from ({app.mother?.user?.name || 'Patient'})</span>
                                </div>
                                <CheckSquare size={18} color="#1ba5aa" />
                            </div>
                        ))
                    ) : (
                        <>
                            <div className="message-card">
                                <div className="message-info">
                                    <div className="message-dot"></div>
                                    <span className="message-text">Message 1, from (name)</span>
                                </div>
                                <CheckSquare size={18} color="#1ba5aa" />
                            </div>
                            <div className="message-card">
                                <div className="message-info">
                                    <div className="message-dot"></div>
                                    <span className="message-text">Message 2, from (name)</span>
                                </div>
                                <CheckSquare size={18} color="#1ba5aa" />
                            </div>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
};

export default DoctorDashboard;
