import { useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { announcementManager } from '@/mock/announcementData';
import { getUsers } from '@/components/LoginModal';

export default function AdminDashboard() {
  const { isAuthenticated, isAdmin, logout } = useContext(AuthContext);
  const { total: announcementCount } = announcementManager.getAnnouncements();
  const users = getUsers();
  const userCount = Object.keys(users).length;

  // 检查是否为管理员
  if (!isAuthenticated || !isAdmin) {
    toast.error('无管理员权限，请先登录');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-blue-900 text-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">XLEX 管理后台</h1>
          <button 
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-sign-out-alt mr-2"></i>退出登录
          </button>
        </div>
      </header>
      
      <div className="flex flex-1 container mx-auto px-4 py-6">
        {/* 侧边导航 */}
        <aside className="w-64 bg-white shadow-md rounded-lg p-4 mr-6">
          <nav className="space-y-2">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">管理菜单</h2>
            
            <Link 
              to="/admin" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-900 hover:text-white rounded-lg transition-colors"
            >
              <i className="fa-solid fa-tachometer-alt w-5 mr-3"></i>
              <span>仪表盘</span>
            </Link>
            
            <Link 
              to="/admin/announcements" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-900 hover:text-white rounded-lg transition-colors"
            >
              <i className="fa-solid fa-bullhorn w-5 mr-3"></i>
              <span>公告管理</span>
            </Link>
            
            <Link 
              to="/admin/users" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-900 hover:text-white rounded-lg transition-colors"
            >
              <i className="fa-solid fa-users w-5 mr-3"></i>
              <span>用户管理</span>
            </Link>
            
            <Link 
              to="/admin/content" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-900 hover:text-white rounded-lg transition-colors"
            >
              <i className="fa-solid fa-file-edit w-5 mr-3"></i>
              <span>网站内容</span>
            </Link>
          </nav>
        </aside>
        
        {/* 主内容区 */}
        <main className="flex-1 bg-white shadow-md rounded-lg p-6">
          <Outlet />
          
          {/* 默认仪表盘内容 */}
          {window.location.pathname === '/admin' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">管理员仪表盘</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-900 text-white rounded-lg p-6 shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm">公告总数</p>
                      <h3 className="text-3xl font-bold mt-1">{announcementCount}</h3>
                    </div>
                    <div className="text-4xl">
                      <i className="fa-solid fa-bullhorn"></i>
                    </div>
                  </div>
                  <Link 
                    to="/admin/announcements"
                    className="text-blue-300 hover:text-white mt-4 inline-block text-sm"
                  >
                    管理公告 <i className="fa-solid fa-arrow-right ml-1"></i>
                  </Link>
                </div>
                
                <div className="bg-green-600 text-white rounded-lg p-6 shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-200 text-sm">用户总数</p>
                      <h3 className="text-3xl font-bold mt-1">{userCount}</h3>
                    </div>
                    <div className="text-4xl">
                      <i className="fa-solid fa-users"></i>
                    </div>
                  </div>
                  <Link 
                    to="/admin/users"
                    className="text-green-200 hover:text-white mt-4 inline-block text-sm"
                  >
                    管理用户 <i className="fa-solid fa-arrow-right ml-1"></i>
                  </Link>
                </div>
                
                <div className="bg-purple-600 text-white rounded-lg p-6 shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-200 text-sm">系统状态</p>
                      <h3 className="text-3xl font-bold mt-1">正常</h3>
                    </div>
                    <div className="text-4xl">
                      <i className="fa-solid fa-check-circle"></i>
                    </div>
                  </div>
                  <div className="text-purple-200 mt-4 inline-block text-sm">
                    最后更新: {new Date().toLocaleString()}
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">管理员须知</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <i className="fa-solid fa-info-circle text-blue-500 mt-1 mr-2"></i>
                    <span>本管理后台仅用于系统管理，请勿泄露管理员账号密码。</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fa-solid fa-info-circle text-blue-500 mt-1 mr-2"></i>
                    <span>请定期备份重要数据，以防数据丢失。</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fa-solid fa-info-circle text-blue-500 mt-1 mr-2"></i>
                    <span>发布重要公告前，请确保内容准确无误。</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}