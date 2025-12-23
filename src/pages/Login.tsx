import React, { useState } from 'react';
import api from '../api/axios'; // استدعيت API الى من Laravel
import { useNavigate, Link  } from 'react-router-dom'; 

const Login: React.FC = () => {
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false); 
    const navigate = useNavigate();

    //  تحدث عندما يضغط على تسجيل الدخول
    //async: هدا الدالة غير متزامينة  حيث ان تستخدم عند انداى عليها بس
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); //مدير ش رفرش للصفحة 
        setLoading(true);//تحميل 

        try {
            const response = await api.post('/login', {
                email: email,
                password: password
            });

            const token = response.data.token;
            localStorage.setItem('token', token);

            alert('You have successfully logged in');
            navigate('/dashboard'); 

        } catch (error: any) {
            console.error(error);
            alert(error.response?.data?.message || 'Invalid login credentials or server is unreachable');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <form onSubmit={handleSubmit} style={formStyle}>
                <h2>Log in</h2>
                <div style={inputGroup}>
                    <label>Email</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                </div>
                <div style={inputGroup}>
                    <label>Possword</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>
                <button type="submit" disabled={loading} style={buttonStyle}>
                    {loading ? ' Processing...' : 'login'}
                </button>
    
            </form>
             <p>Do not have an account?<Link to="/register">Create one</Link></p>
        </div>
    );
};

// تنسيقات بسيطة (CSS-in-JS) لجعل الشكل مقبولاً
const formStyle: React.CSSProperties = {
    padding: '20px', border: '1px solid #ccc', borderRadius: '8px', width: '300px', backgroundColor: '#f9f9f9'
};
const inputGroup: React.CSSProperties = {
    marginBottom: '15px', display: 'flex', flexDirection: 'column'
};
const buttonStyle: React.CSSProperties = {
    width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
};

export default Login;