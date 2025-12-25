import api from './axios';

export const taskService = {
  
    getTasksByList: (listId: string) => api.get(`/lists/${listId}/tasks`),
    
    addTask: (listId: string, data: { title: string, description?: string, priority: string, due_date?: string }) => 
        api.post(`/lists/${listId}/tasks`, data),
    
    toggleTask: (taskId: number) => api.patch(`/tasks/${taskId}/toggle`),
    
    deleteTask: (taskId: number) => api.delete(`/tasks/${taskId}`),
    
    updateTask: (taskId: number, data: any) => api.put(`/tasks/${taskId}`, data),

    getDashboardStats: () => api.get('/dashboard/stats'),
    
      getAllTasks: () => api.get('/tasks/all'),

};