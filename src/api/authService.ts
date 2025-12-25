import api from './axios'; 

export const authService = {
    
    logout: () => api.post('/logout'),
};