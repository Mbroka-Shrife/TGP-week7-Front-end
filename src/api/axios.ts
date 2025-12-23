import axios from 'axios';

const api = axios.create({
    // هذا هو رابط السيرفر الذي يظهر لك عند تشغيل Laravel (غالباً 8000)
    baseURL: 'http://127.0.0.1:8000/api', 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

// إضافة "Interceptor" لإرسال التوكن تلقائياً بعد تسجيل الدخول
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;