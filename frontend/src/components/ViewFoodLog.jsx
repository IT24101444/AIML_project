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
    Activity,
    ArrowLeft,
    Bell,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import './ViewFoodLog.css';
import './ChildDashboard.css';

const ViewFoodLog = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [logs, setLogs] = useState([]);
    const [filteredLogs, setFilteredLogs] = useState([]);

    // We'll use a simple HTML date input to serve as the functional layer, 
    // even though the screenshot shows a calendar widget. 
    // For simplicity & perfect filtering, let's stick to the exact YYYY-MM-DD input.
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        // Fetch Child Feeding Logs for Child ID 1
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/v1/feeding-logs/child/1');
            if (res.data) {
                setLogs(res.data);
                filterLogsByDate(res.data, selectedDate);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filterLogsByDate = (allLogs, dateStr) => {
        const filtered = allLogs.filter(log => log.date === dateStr);
        setFilteredLogs(filtered);
    };

    const handleDateChange = (e) => {
        const newDate = e.target.value;
        setSelectedDate(newDate);
        filterLogsByDate(logs, newDate);
    };

    const handleDelete = async (logId) => {
        if (!window.confirm("Are you sure you want to delete this log?")) return;
        try {
            await axios.delete(`http://localhost:8080/api/v1/feeding-logs/${logId}`);
            alert("Log deleted successfully!");
            fetchLogs(); // refresh
        } catch (err) {
            console.error(err);
            alert("Failed to delete log");
        }
    };

    const handleEdit = (logId) => {
        alert("Edit functionality coming soon! Log ID: " + logId);
    };

    // Render dummy calendar days (aesthetic only, matching screenshot)
    const renderCalendarDays = () => {
        const days = [];
        const headers = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

        headers.forEach(h => {
            days.push(<div key={h} className="calendar-day-header">{h}</div>);
        });

        days.push(<div key="b1" className="calendar-day"></div>);
        days.push(<div key="b2" className="calendar-day"></div>);

        for (let i = 1; i <= 30; i++) {
            const isActive = i === 9; // static highlight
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
        <div className="view-foodlog-container">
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
                <div className="nav-item">
                    <History /> Appointment History
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/childFeedingDetails')}>
                    <Apple /> Nutrition Guidance
                </div>
                <div className="nav-item">
                    <Syringe /> Vaccination Scheduler
                </div>
                <div className="nav-item active">
                    <Activity /> Symptoms Tracker
                </div>
            </div>

            {/* Main Content */}
            <div className="foodlog-main-content">
                <div className="foodlog-header">
                    <h1>Child Feeding Log</h1>
                    <div className="divider"></div>
                </div>

                <div className="section-title">Feeding Log</div>

                <div className="date-picker-area">
                    <label>Select Date</label>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                        {/* Interactive Date Input for strict logic filtering */}
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <input
                                type="date"
                                className="date-input-styled"
                                value={selectedDate}
                                onChange={handleDateChange}
                                style={{ marginBottom: '1rem' }}
                            />
                        </div>

                        {/* Visual Calendar UI to match screenshot exact aesthetics */}
                        <div className="calendar-box" style={{ maxWidth: '300px', margin: 0 }}>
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

                <div className="foodlog-table-wrapper">
                    {loading ? (
                        <div className="empty-state">Loading logs...</div>
                    ) : filteredLogs.length === 0 ? (
                        <div className="empty-state">No feeding logs found for {selectedDate}. Create one in Nutrition Guidance!</div>
                    ) : (
                        <table className="foodlog-table">
                            <thead>
                                <tr>
                                    <th>Date & Time</th>
                                    <th>Food Selection</th>
                                    <th>Portion Size</th>
                                    <th>Reaction</th>
                                    <th>Notes</th>
                                    <th></th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredLogs.map(log => (
                                    <tr key={log.id}>
                                        <td>
                                            <div className="date-time-cell">
                                                <span>{log.date}</span>
                                                <span>{log.feedingTime}</span>
                                            </div>
                                        </td>
                                        <td className="bold-text">
                                            {log.foodSelection || '-'}
                                        </td>
                                        <td className="bold-text">
                                            {log.portionSize || '-'}
                                        </td>
                                        <td className="bold-text">
                                            {log.babyReaction || '-'}
                                        </td>
                                        <td className="bold-text" style={{ maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {log.notes || 'None'}
                                        </td>
                                        <td>
                                            <button className="action-btn" onClick={() => handleEdit(log.id)}>Edit</button>
                                        </td>
                                        <td>
                                            <button className="action-btn" onClick={() => handleDelete(log.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ViewFoodLog;
