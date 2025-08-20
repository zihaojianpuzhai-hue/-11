import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

// 页面导入
import Home from "@/pages/Home";
import AnnouncementDetail from "@/pages/AnnouncementDetail";
import AnnouncementList from "@/pages/AnnouncementList";
import AboutUs from "@/pages/AboutUs";
import ProductIntroduction from "@/pages/ProductIntroduction";
import SecurityCenter from "@/pages/SecurityCenter";
import DeveloperDocumentation from "@/pages/DeveloperDocumentation";

// 管理员页面
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AnnouncementManagement from "@/pages/admin/AnnouncementManagement";
import UserManagement from "@/pages/admin/UserManagement";
import WebsiteContentManagement from "@/pages/admin/WebsiteContentManagement";

// 保护路由组件
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin } = React.useContext(AuthContext);
  
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (requireAdmin && !isAdmin) return <Navigate to="/" replace />;
  
  return children;
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // 认证处理
  const authHandlers = {
    login: (value: boolean, admin?: boolean) => {
      setIsAuthenticated(value);
      if (admin) setIsAdmin(admin);
    },
    logout: () => {
      setIsAuthenticated(false);
      setIsAdmin(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      isAdmin, 
      setIsAuthenticated: authHandlers.login, 
      logout: authHandlers.logout 
    }}>
      <Routes>
        {/* 公共路由 */}
        <Route path="/" element={<Home />} />
        <Route path="/announcements" element={<AnnouncementList />} />
        <Route path="/announcements/:id" element={<AnnouncementDetail />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/product" element={<ProductIntroduction />} />
        <Route path="/security" element={<SecurityCenter />} />
        <Route path="/developer" element={<DeveloperDocumentation />} />
        
        {/* 管理员路由 */}
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/announcements" element={
          <ProtectedRoute requireAdmin>
            <AnnouncementManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute requireAdmin>
            <UserManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/content" element={
          <ProtectedRoute requireAdmin>
            <WebsiteContentManagement />
          </ProtectedRoute>
        } />
      </Routes>
    </AuthContext.Provider>
  );
}