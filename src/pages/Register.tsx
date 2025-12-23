import React, { useState } from 'react';
import api from '../api/axios'; // استدعيت API الى من Laravel
import { useNavigate, Link } from 'react-router-dom';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/register', {
                name: name,
                email: email,
                password: password
            });

            alert('Account created successfully. You can do login');
            navigate('/login'); 

        } catch (error: any) {
            console.error(error);
            alert(error.response?.data?.message || 'An error occurred during registration');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <form onSubmit={handleSubmit} style={formStyle}>
                <h2>Create Account</h2>
                <div style={inputGroup}>
                    <label>Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div style={inputGroup}>
                    <label>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div style={inputGroup}>
                    <label> </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" disabled={loading} style={buttonStyle}>
                    {loading ? 'جاري المعالجة...' : 'تسجيل حساب'}
                </button>
                <p style={{ marginTop: '10px' }}>
                    لديك حساب بالفعل؟ <Link to="/login">سجل دخولك هنا</Link>
                </p>
            </form>
        </div>
    );
};

// التنسيقات (نفس تنسيقات اللوجن ليكون الشكل متناسقاً)
const formStyle: React.CSSProperties = { padding: '20px', border: '1px solid #ccc', borderRadius: '8px', width: '350px', backgroundColor: '#f9f9f9' };
const inputGroup: React.CSSProperties = { marginBottom: '15px', display: 'flex', flexDirection: 'column' };
const buttonStyle: React.CSSProperties = { width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };

export default Register;