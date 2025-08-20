import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { quantumSecurityData } from '@/mock/quantumSecurityData';
import LoginModal from './LoginModal';
import { AuthContext } from '@/contexts/authContext';

export default function Header() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { isAuthenticated, isAdmin, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
  return (
    <header className="relative w-full py-6 px-4 md:px-8 z-10">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <div className="text-white text-3xl font-bold tracking-tight">
            {quantumSecurityData.brandName}
          </div>
          <div className="text-white text-4xl md:text-5xl font-bold text-center">
            {quantumSecurityData.mainTitle}
          </div>
          
          {/* 登录/登出按钮 */}
          <div className="flex justify-end space-x-4">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <button 
                    onClick={() => navigate('/admin')}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                  >
                    <i className="fa-solid fa-cog mr-2"></i>管理后台
                  </button>
                )}
                <button 
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  <i className="fa-solid fa-sign-out-alt mr-2"></i>退出登录
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                <i className="fa-solid fa-user mr-2"></i>登录
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* 登录模态框 */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </header>
  );
}