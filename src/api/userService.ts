import api from './axios'; 

export const userService = {

    getProfile: () => api.get('/user/me'),
    updateProfile: (data: any) => api.put('/user/update', data),
};