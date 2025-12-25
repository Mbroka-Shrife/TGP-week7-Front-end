import React, { useState } from 'react';
import api from '../api/axios'; 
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
            await api.post('/register', {
                name: name,
                email: email,
                password: password
            });

            alert('Account created successfully. You can now login');
            navigate('/login'); 

        } catch (error: any) {
            console.error(error);
            alert(error.response?.data?.message || 'An error occurred during registration');
        } finally {
            setLoading(false);
        }
    };

    return (
   
        <div className="min-h-screen w-full flex items-center justify-center bg-[#284824] relative overflow-hidden font-sans" dir="ltr">
       
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#336A29] blur-[120px] opacity-20 rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#80B155] blur-[120px] opacity-20 rounded-full"></div>

   
            <div className="relative z-10 w-full max-w-[450px] p-10 bg-white/10 backdrop-blur-xl border border-white rounded-[2.5rem] shadow-2xl mx-4 animate-in fade-in zoom-in-95 duration-500">
                
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-black text-white tracking-tight mb-2">Join Us</h2>
                    <p className="text-white text-sm font-medium">Start organizing your tasks today</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    
             
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white uppercase tracking-[0.2em] ml-2">Full Name</label>
                        <input 
                            type="text" 
                            className="w-full p-4 bg-white/5 border border-white rounded-2xl outline-none focus:border-[#80B155] focus:bg-white/10 transition-all text-white font-bold placeholder:text-white/20"
                            placeholder="How should we call you?"
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                        />
                    </div>

     
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white uppercase tracking-[0.2em] ml-2">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full p-4 bg-white/5 border border-white rounded-2xl outline-none focus:border-[#80B155] focus:bg-white/10 transition-all text-white font-bold placeholder:text-white/20"
                            placeholder="your@email.com"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>

     
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white uppercase tracking-[0.2em] ml-2">Secure Password</label>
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
                        className="w-full py-4 mt-6 bg-gradient-to-r from-[#498428] to-[#80B155] text-white font-black rounded-2xl shadow-xl shadow-green-900/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2 italic">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Creating Account...
                            </span>
                        ) : 'Create My Account'}
                    </button>
                </form>

        
                <div className="mt-8 text-center border-t border-white/5 pt-6">
                    <p className="text-white text-xs font-bold">
                        Already have an account? 
                        <Link to="/login" className="text-amber-200 ml-2 hover:underline tracking-wide">Log in here</Link>
                    </p>
                </div>
            </div>

           
        </div>
    );
};

export default Register;