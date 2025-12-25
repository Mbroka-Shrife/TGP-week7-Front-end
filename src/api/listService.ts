import api from './axios';

export const listService = {
    
    getAllLists: () => api.get('/alllists'),
    
    createList: (data: any) => api.post('/lists', data),
    
    updateList: (id: number, data: any) => api.put(`/lists/${id}`, data),
    
    deleteList: (id: number) => api.delete(`/lists/${id}`),
};