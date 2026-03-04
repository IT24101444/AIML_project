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
    ChevronRight
} from 'lucide-react';
import './MotherDashboard.css';

const MotherDashboard = () => {
    const navigate = useNavigate();
    const [mother, setMother] = useState(null);
    const [upcomingAppointments, setUpcomingAppointments] = useState([]);
    const [pastAppointments, setPastAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fallbackData = {
        user: { name: 'Sarah Connor', phoneNumber: '0712345678' },
        pregnancyStatus: 'Active',
        bloodGroup: 'O+',
        children: [
            { id: 1, name: 'John Connor' }
        ]
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Attempt to fetch mother by user ID 1 or a specific Mother ID
                // Replace 1 with dynamic ID if auth is implemented
                const motherRes = await axios.get('http://localhost:8080/api/v1/mothers/1');
                setMother(motherRes.data);

                try {
                    const upcomingRes = await axios.get(`http://localhost:8080/api/v1/appointments/mother/${motherRes.data.id}/upcoming`);
                    setUpcomingAppointments(upcomingRes.data);
                    const pastRes = await axios.get(`http://localhost:8080/api/v1/appointments/mother/${motherRes.data.id}/past`);
                    setPastAppointments(pastRes.data);
                } catch (err) {
                    console.warn('Appointments fetch failed, using fallback empty arrays', err);
                }
            } catch (error) {
                console.error("Failed to fetch data from API. Using fallback mock data.", error);
                setMother(fallbackData);
                setUpcomingAppointments([
                    { aId: 1, scheduleDate: '2025-04-01T09:41:00', purpose: 'Checkup', location: 'Location' },
                    { aId: 2, scheduleDate: '2025-04-01T09:41:00', purpose: 'Vaccine', location: 'Location' },
                    { aId: 3, scheduleDate: '2025-04-01T09:41:00', purpose: 'Consultation', location: 'Location' }
                ]);
                setPastAppointments([
                    { aId: 4, scheduleDate: '2025-04-01T09:41:00', purpose: 'Missed Checkup', location: 'Location' }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleCancel = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/v1/appointments/${id}`);
            setUpcomingAppointments(prev => prev.filter(app => app.aId !== id));
        } catch (err) {
            console.error("Cancel failed", err);
            // For mock UI interactivity:
            setUpcomingAppointments(prev => prev.filter(app => app.aId !== id));
        }
    };

    if (loading) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading Dashboard...</div>;
    }

    const motherDetails = mother || fallbackData;
    const userName = motherDetails?.user?.name || "User";
    const contactNo = motherDetails?.user?.phoneNumber || "N/A";
    const children = motherDetails?.children || fallbackData.children;

    // Render dummy calendar days
    const renderCalendarDays = () => {
        const days = [];
        const headers = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

        headers.forEach(h => {
            days.push(<div key={h} className="calendar-day-header">{h}</div>);
        });

        // Start with some blanks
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

        // Some muted days from next month
        for (let i = 1; i <= 4; i++) {
            days.push(<div key={`n${i}`} className="calendar-day muted">{i}</div>);
        }

        return days;
    };

    const formatDateTime = (dateStr) => {
        if (!dateStr) return { date: 'Apr 1, 2025', time: '9:41 AM' };
        try {
            const d = new Date(dateStr);
            return {
                date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
            };
        } catch (e) {
            return { date: 'Apr 1, 2025', time: '9:41 AM' };
        }
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-avatar">
                    <User />
                </div>

                <div className="nav-item active">
                    <LayoutDashboard /> Dashboard
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/bookAppointment')}>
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
                        <button className="icon-btn back-btn" aria-label="Go Back">
                            <ArrowLeft />
                        </button>
                        <button className="icon-btn" aria-label="Notifications">
                            <Bell />
                        </button>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="appointments-section">
                    {/* Calendar */}
                    <div className="calendar-wrapper">
                        <h2>Your Appointments</h2>
                        <div className="calendar-box">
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

                    {/* Upcoming & Missed Appointments */}
                    <div className="appointments-list">
                        <h3>Upcoming Appointments</h3>
                        {upcomingAppointments.length === 0 ? (
                            <p>No upcoming appointments.</p>
                        ) : (
                            upcomingAppointments.map((app, idx) => {
                                const { date, time } = formatDateTime(app.scheduleDate);
                                return (
                                    <div key={idx} className="appointment-item">
                                        <span className="appointment-badge">{date}</span>
                                        <span className="appointment-badge">{time}</span>
                                        <span className="appointment-badge">{app.location || 'Location'}</span>
                                        <button className="cancel-btn" onClick={() => handleCancel(app.aId)}>Cancel</button>
                                    </div>
                                );
                            })
                        )}

                        <h3 style={{ marginTop: '2rem' }}>Missed Appointments</h3>
                        {pastAppointments.length === 0 ? (
                            <p>No missed appointments.</p>
                        ) : (
                            pastAppointments.map((app, idx) => {
                                const { date, time } = formatDateTime(app.scheduleDate);
                                return (
                                    <div key={idx} className="appointment-item">
                                        <span className="appointment-badge">{date}</span>
                                        <span className="appointment-badge">{time}</span>
                                        <span className="appointment-badge">{app.location || 'Location'}</span>
                                    </div>
                                );
                            })
                        )}

                    </div>
                </div>

                {/* Mother Details */}
                <div className="details-section">
                    <div className="details-header">
                        <span>Mother Details</span>
                    </div>

                    <div className="mother-details-container">
                        <div className="details-grid">
                            <div className="detail-row">
                                <span className="detail-label">Full Name</span>
                                <span className="detail-value">{userName}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Age</span>
                                <span className="detail-value">28</span> {/* Mock */}
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Address</span>
                                <span className="detail-value">123, Main Street, Colombo</span> {/* Mock */}
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Husband/Guardian Name</span>
                                <span className="detail-value">John Doe</span> {/* Mock */}
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">PHM Assigned</span>
                                <span className="detail-value">Mrs. Silva</span> {/* Mock */}
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">MOH Area</span>
                                <span className="detail-value">Colombo South</span> {/* Mock */}
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Contact No</span>
                                <span className="detail-value">{contactNo}</span>
                            </div>
                        </div>

                        <div className="large-avatar">
                            <User />
                        </div>
                    </div>
                </div>

                {/* Child Details */}
                <div className="details-section child-details">
                    <div className="details-header">
                        <span>Child Details</span>
                    </div>

                    <div>
                        {children && children.length > 0 ? (
                            children.map((child, idx) => (
                                <div key={idx} style={{ marginBottom: '8px', color: '#666', fontSize: '15px' }}>
                                    {child.name || 'example'}
                                </div>
                            ))
                        ) : (
                            <>
                                <div style={{ marginBottom: '8px', color: '#666', fontSize: '15px' }}>example</div>
                                <div style={{ marginBottom: '8px', color: '#666', fontSize: '15px' }}>example</div>
                                <div style={{ marginBottom: '8px', color: '#666', fontSize: '15px' }}>example</div>
                            </>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MotherDashboard;
