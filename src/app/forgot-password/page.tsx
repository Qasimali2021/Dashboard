'use client'
import React, { useState } from 'react';
import {  useRouter } from "next/navigation";
import axios from 'axios';
const NewPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useRouter();
    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const res = await axios.post('https://dashboardcodebotx-production.up.railway.app/api/CreateOtp/', {
                email
            });
            setMessage(res.data.message);
            console.log(res.data.message)
            navigate.push('/reset')
        } catch (err) {
            setError('Something went wrong.');
        }
    };
    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
            <h2>Enter Email</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="email"
                        placeholder="Enter new password"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '10px' ,color:'black' }}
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
                    Send
                </button>
            </form>
        </div>
    );
};

export default NewPassword;

