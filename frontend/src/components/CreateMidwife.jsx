import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CreateMidwife.css';

const CreateMidwife = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        id: '',
        email: '',
        contactNumber: '',
        dob: '',
        address: '',
        gnDivision: '',
        licenseNumber: '',
        mohArea: '',
        password: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setMsg("Passwords do not match");
            return;
        }

        setLoading(true);
        setMsg('');

        try {
            await axios.post('http://localhost:8080/api/v1/midwives/register', formData);
            setMsg("Midwife account created successfully!");
            setFormData({
                firstName: '', lastName: '', id: '', email: '', contactNumber: '', dob: '',
                address: '', gnDivision: '', licenseNumber: '', mohArea: '', password: '', confirmPassword: ''
            });

            setTimeout(() => {
                navigate('/api/v1/doctorDashboard');
            }, 2000);
        } catch (err) {
            console.error(err);
            setMsg("Error submitting form. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-midwife-container">
            <div className="create-main-content">
                <div className="create-header">
                    <h1>Create Your Account</h1>
                </div>

                <div className="create-details-title">Midwife Details</div>

                <form className="create-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group-half">
                            <label>First Name</label>
                            <input name="firstName" placeholder="Name" value={formData.firstName} onChange={handleChange} required />
                        </div>
                        <div className="form-group-half">
                            <label>Last Name</label>
                            <input name="lastName" placeholder="Name" value={formData.lastName} onChange={handleChange} required />
                        </div>
                        <div className="form-group-half">
                            <label>ID</label>
                            <input name="id" placeholder="Nic" value={formData.id} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group-half">
                            <label>Email</label>
                            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="form-group-half" style={{ flex: 2, paddingRight: '2rem' }}>
                            <label>Contact Number</label>
                            <input name="contactNumber" placeholder="Phone Number" value={formData.contactNumber} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group-half">
                            <label>DOB</label>
                            <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
                        </div>
                        <div className="form-group-half" style={{ flex: 2, paddingRight: '2rem' }}>
                            <label>Address</label>
                            <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group-half">
                            <label>GN Division</label>
                            <input name="gnDivision" placeholder="Name" value={formData.gnDivision} onChange={handleChange} required />
                        </div>
                        <div className="form-group-half" style={{ flex: 2, paddingRight: '2rem' }}>
                            <label>License number</label>
                            <input name="licenseNumber" placeholder="Address" value={formData.licenseNumber} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group-half">
                            <label>MOH Area</label>
                            <input name="mohArea" placeholder="Name" value={formData.mohArea} onChange={handleChange} required />
                        </div>
                        <div className="form-group-half" style={{ flex: 2 }}></div>
                    </div>

                    <div className="form-group-full">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Add A Strong Password" value={formData.password} onChange={handleChange} required />
                    </div>

                    <div className="form-group-full">
                        <label>Confirm Password</label>
                        <input type="password" name="confirmPassword" placeholder="Confirm Your Password" value={formData.confirmPassword} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="create-btn" disabled={loading}>
                        Create Account
                    </button>
                    {msg && <div className="success-callout">{msg}</div>}
                </form>
            </div>

            <div className="create-bg-shape"></div>
        </div>
    );
};

export default CreateMidwife;
