import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './pages/Dashboard/DashboardLayout'; 
import ListsPage from './pages/Dashboard/ListPasge'; 
import Analytics from './pages/Dashboard/AnalyticPage';
import ShowAllTask from './pages/Dashboard/ShowAllTask';
import Profile from './pages/Dashboard/Profile';
import TasksPage from './pages/Dashboard/TaskPage'; // تأكد من وجود حرف s هنا وفي اسم الملف
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         {/* مجموعة روابط لوحة التحكم */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        
        {/* التوجيه التلقائي: أول صفحة تفتح هي الإحصائيات */}
        <Route index element={<Navigate to="analytics" replace />} />

        {/* ترتيب الصفحات الأخرى */}
        <Route path="analytics" element={<Analytics />} />
        <Route path="lists" element={<ListsPage />} />
        <Route path="/dashboard/lists/:listId/tasks" element={<TasksPage />} />
        <Route path="tasks" element={<ShowAllTask />} />
        <Route path="profile" element={<Profile />} />
        
      </Route>
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;