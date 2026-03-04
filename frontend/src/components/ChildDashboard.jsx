import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    User,
    LayoutDashboard,
    Apple,
    Syringe,
    ArrowLeft,
    Bell
} from 'lucide-react';
import './ChildDashboard.css';

const ChildDashboard = () => {
    const navigate = useNavigate();
    const [child, setChild] = useState(null);

    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [bmiResult, setBmiResult] = useState(null);

    const [loading, setLoading] = useState(true);

    const fallbackData = {
        name: 'Sarah Connor JR',
        age: '3',
        address: '123, Main Street, Colombo',
        motherName: 'Jane Sarah Silva',
        fatherName: 'John Doe',
        mohArea: 'Colombo South',
        contactNo: '0711234567',
        dateOfBirth: '2022-05-10'
    };

    useEffect(() => {
        // Attempt to fetch mother to get mother details
        axios.get('http://localhost:8080/api/v1/mothers/1')
            .then(motherRes => {
                const motherData = motherRes.data;

                // Attempt to fetch first child
                axios.get('http://localhost:8080/api/v1/children')
                    .then(childRes => {
                        if (childRes.data && childRes.data.length > 0) {
                            const fetchedChild = childRes.data[0];
                            const childRec = fetchedChild.childRecord;

                            setChild({
                                name: childRec?.name || 'Example Child',
                                age: childRec?.dob ? new Date().getFullYear() - new Date(childRec.dob).getFullYear() : 'N/A',
                                address: '123, Main Street, Colombo',
                                motherName: motherData?.user?.name || 'Jane Doe',
                                fatherName: 'N/A', // Not supported in backend
                                mohArea: 'Colombo South',
                                contactNo: motherData?.user?.phoneNumber || 'N/A',
                                dateOfBirth: childRec?.dob || 'N/A'
                            });
                        } else {
                            setChild(fallbackData);
                        }
                    })
                    .catch(() => setChild(fallbackData))
                    .finally(() => setLoading(false));
            })
            .catch(() => {
                setChild(fallbackData);
                setLoading(false);
            });
    }, []);

    const calculateBMI = () => {
        if (!weight || !height) {
            alert('Please enter both weight and height');
            return;
        }

        const w = parseFloat(weight);
        const h = parseFloat(height); // Assumed in meters if decimal, or cm? Let's assume height is in cm for UI ease

        // Convert cm to meters
        const heightInMeters = h > 3 ? h / 100 : h;

        const bmi = w / (heightInMeters * heightInMeters);

        let category = '';
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi >= 18.5 && bmi <= 24.9) category = 'Healthy weight';
        else if (bmi >= 25 && bmi <= 29.9) category = 'Overweight';
        else category = 'Obese';

        setBmiResult({
            value: bmi.toFixed(1),
            category: category
        });
    };

    if (loading) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading Child Profile...</div>;
    }

    const childDetails = child || fallbackData;

    return (
        <div className="child-dashboard-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-avatar">
                    <User />
                </div>

                <div className="nav-item active">
                    <LayoutDashboard /> Dashboard
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/childFeedingDetails')}>
                    <Apple /> Nutrition Guidance
                </div>
                <div className="nav-item">
                    <Syringe /> Vaccination Scheduler
                </div>
                <div className="nav-item" onClick={() => navigate('/api/v1/viewFoodlog')}>
                    <Apple /> View Foodlog
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <div className="header">
                    <h1>Welcome, my child</h1>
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

                {/* Child Details */}
                <div className="details-section">
                    <div className="details-header">
                        <span>Child Details</span>
                    </div>

                    <div className="child-details-container">
                        <div className="details-grid">
                            <div className="detail-row">
                                <span className="detail-label">Full Name :</span>
                                <span className="detail-value">{childDetails.name}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Age :</span>
                                <span className="detail-value">{childDetails.age}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Address :</span>
                                <span className="detail-value">{childDetails.address}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Mother Name :</span>
                                <span className="detail-value">{childDetails.motherName}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Father Name :</span>
                                <span className="detail-value">{childDetails.fatherName}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">MOH Area :</span>
                                <span className="detail-value">{childDetails.mohArea}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Contact No :</span>
                                <span className="detail-value">{childDetails.contactNo}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Date of Birth :</span>
                                <span className="detail-value">{childDetails.dateOfBirth}</span>
                            </div>
                        </div>

                        <div className="large-avatar">
                            <User />
                        </div>
                    </div>
                </div>

                {/* Calculate BMI */}
                <div className="details-section" style={{ marginTop: '2rem' }}>
                    <div className="details-header">
                        <span>Calculate BMI</span>
                    </div>

                    <div className="bmi-section">
                        <div className="bmi-form">
                            <div className="bmi-group">
                                <label>Enter Weight (kg)</label>
                                <input
                                    type="number"
                                    placeholder="Value"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                />
                            </div>
                            <div className="bmi-group">
                                <label>Enter Height (cm)</label>
                                <input
                                    type="number"
                                    placeholder="Value"
                                    value={height}
                                    onChange={(e) => setHeight(e.target.value)}
                                />
                            </div>
                            <button className="calculate-btn" onClick={calculateBMI}>
                                Calculate
                            </button>
                        </div>

                        <div className="bmi-results">
                            Results :
                            {bmiResult && (
                                <div className="bmi-value-display">
                                    {bmiResult.value} BMI ({bmiResult.category})
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ChildDashboard;
