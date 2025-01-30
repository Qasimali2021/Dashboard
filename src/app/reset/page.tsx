'use client'
import React, { useState } from 'react';
import { useParams, useRouter } from "next/navigation";
import axios from 'axios';

const NewPassword = () => {
    const { token } = useParams();
    
    const [newPassword, setNewPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useRouter();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const res = await axios.post('https://dashboardcodebotx-production.up.railway.app/api/CreateOtp/reset-password', {
               otp, newPassword
            });
            setMessage(res.data.message);
            console.log(res.data.message)
            navigate.push('/login')
        } catch (err) {
            setError('Something went wrong.');

        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
            <h2>Enter Email and OTP </h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="password"
                        name="newPassword"
                        placeholder="Enter new Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '10px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="text"
                        name="otp"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                        style={{ width: '100%', padding: '10px' }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        background: '#007BFF',
                        color: '#fff',
                        border: 'none',
                        cursor: 'pointer',
                    }}
                >
                    Update Password
                </button>
            </form>
            {message && <p style={{ color: 'green', marginTop: '15px' }}>{message}</p>}
            {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}
        </div>
    );
};

export default NewPassword;

