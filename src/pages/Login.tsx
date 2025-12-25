import React, { useState } from 'react';
import api from '../api/axios'; 
import { useNavigate, Link } from 'react-router-dom'; 

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false); 
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); 
        setLoading(true);

        try {
            const response = await api.post('/login', {
                email: email,
                password: password
            });

            const token = response.data.token;
            localStorage.setItem('token', token);
            navigate('/dashboard'); 

        } catch (error: any) {
            console.error(error);
            alert(error.response?.data?.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
   
        <div className="min-h-screen w-full flex items-center justify-center bg-[#284824] relative overflow-hidden font-sans" dir="ltr">

            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#336A29] blur-[120px] opacity-20 rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#80B155] blur-[120px] opacity-20 rounded-full"></div>
            <div className="relative z-10 w-full max-w-[400px] p-10 bg-white/10 backdrop-blur-xl border border-white rounded-[2.5rem] shadow-2xl mx-4">
                
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-black text-white tracking-tight mb-2">Log in</h2>
                    <p className="text-white text-sm font-medium">Welcome back to your space</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                
                    <div className="space-y-2">
                        <label className="  text-[10px] font-black text-white uppercase tracking-[0.2em] ml-2">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full p-4 bg-white/5 border border-white rounded-2xl outline-none focus:border-[#80B155] focus:bg-white/10 transition-all text-white font-bold placeholder:text-white/20 mb-3"
                            placeholder="username@email.com"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-2">
                            <label className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Password</label>
                        </div>
                        <input 
                            type="password" 
                            className="w-full p-4 bg-white/5 border border-white rounded-2xl outline-none focus:border-[#80B155] focus:bg-white/10 transition-all text-white font-bold placeholder:text-white/20"
                            placeholder="••••••••"
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading} 
                        className="w-full py-4 mt-4 bg-gradient-to-r from-[#498428] to-[#80B155] text-white font-black rounded-2xl shadow-xl shadow-green-900/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2 italic">
                                <div className="w-4 h-4 border-2 border-white border-t-white rounded-full animate-spin"></div>
                                Authenticating...
                            </span>
                        ) : 'Login Now'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-white text-xs font-bold">
                        Don't have an account? 
                        <Link to="/register" className="text-amber-200 ml-2 hover:underline tracking-wide">Signup</Link>
                    </p>
                </div>
            </div>

           
        </div>
    );
};

export default Login;