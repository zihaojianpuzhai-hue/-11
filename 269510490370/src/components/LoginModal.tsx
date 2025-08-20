import { useState, useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// 从localStorage获取用户
export const getUsers = () => {
  const usersJson = localStorage.getItem('xlexUsers');
  return usersJson ? JSON.parse(usersJson) : { demo: { password: 'password', email: 'demo@example.com' } };
};

// 保存用户到localStorage
export const saveUser = (username: string, userData: { password: string; email: string }) => {
  const users = getUsers();
  users[username] = userData;
  localStorage.setItem('xlexUsers', JSON.stringify(users));
};

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const { setIsAuthenticated } = useContext(AuthContext);
  
  // 切换模式时重置表单
  useEffect(() => {
    setFormError('');
    if (isRegisterMode) {
      setEmail('');
      setConfirmPassword('');
    }
  }, [isRegisterMode]);
  
  // 表单验证
  const validateForm = () => {
    if (isRegisterMode) {
      // 注册表单验证
      if (!email.includes('@')) {
        setFormError('请输入有效的邮箱地址');
        return false;
      }
      
      if (password.length < 8) {
        setFormError('密码长度至少为8个字符');
        return false;
      }
      
      if (password !== confirmPassword) {
        setFormError('两次输入的密码不一致');
        return false;
      }
      
      // 检查用户名是否已存在
      const users = getUsers();
      if (users[username]) {
        setFormError('用户名已存在，请选择其他用户名');
        return false;
      }
    }
    
    setFormError('');
    return true;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      const users = getUsers();
      
      if (isRegisterMode) {
        // 注册新用户
        saveUser(username, { password, email });
        toast.success('注册成功，请登录');
        setIsRegisterMode(false);
      } else {
        // 用户登录
        const user = users[username];
        // 管理员登录验证 (admin/admin123)
        const isAdmin = isAdminLogin && username === 'admin' && password === 'admin123';
        
        if (isAdmin || (user && user.password === password)) {
          setIsAuthenticated(true, isAdmin);
          toast.success(isAdmin ? '管理员登录成功' : '登录成功');
          onClose();
        } else {
          toast.error(isAdminLogin ? '管理员用户名或密码错误' : '用户名或密码错误');
        }
      }
      
      setIsLoading(false);
    }, 1000);
  };
  
  // 添加useEffect控制body滚动
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // 防止内容跳动
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    
    return () => {
      // 组件卸载时恢复body样式
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 pointer-events-auto">
      <div className="bg-blue-950 border border-blue-800 rounded-xl w-full max-w-md overflow-hidden transform transition-all shadow-2xl">
        
        {/* Modal header */}
        <div className="flex justify-between items-center p-6 border-b border-blue-800">
           <h2 className="text-2xl font-bold text-white">
             {isRegisterMode ? '用户注册' : (isAdminLogin ? '管理员登录' : '用户登录')}
           </h2>
           <button 
             onClick={onClose}
             className="text-blue-400 hover:text-white transition-colors"
          >
            <i className="fa-solid fa-times"></i>
          </button>
        </div>
        
        {/* Modal body */}
        <div className="p-6">
          {formError && (
            <div className="mb-4 p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-400 text-sm flex items-center">
              <i className="fa-solid fa-exclamation-circle mr-2"></i>
              {formError}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 用户名 */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-blue-300 mb-1">用户名</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-solid fa-user text-blue-400"></i>
                </div>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-blue-900 border border-blue-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-blue-500"
                  placeholder="请输入用户名"
                  required
                />
              </div>
            </div>
            
            {/* 邮箱 (仅注册模式显示) */}
            {isRegisterMode && (
              <div className="animate-fadeIn">
                <label htmlFor="email" className="block text-sm font-medium text-blue-300 mb-1">邮箱</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fa-solid fa-envelope text-blue-400"></i>
                  </div>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-blue-900 border border-blue-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-blue-500"
                    placeholder="请输入邮箱地址"
                    required
                  />
                </div>
              </div>
            )}
            
            {/* 密码 */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-blue-300 mb-1">密码</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-solid fa-lock text-blue-400"></i>
                </div>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-blue-900 border border-blue-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-blue-500"
                  placeholder={isRegisterMode ? "请输入至少8位密码" : "请输入密码"}
                  required
                />
              </div>
            </div>
            
            {/* 确认密码 (仅注册模式显示) */}
            {isRegisterMode && (
              <div className="animate-fadeIn">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-blue-300 mb-1">确认密码</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fa-solid fa-lock text-blue-400"></i>
                  </div>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-blue-900 border border-blue-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-blue-500"
                    placeholder="请再次输入密码"
                    required
                  />
                </div>
              </div>
            )}
            
            {/* 记住我 (仅登录模式显示) */}
            {!isRegisterMode && (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-blue-700 rounded bg-blue-900"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-blue-300">
                    记住我
                  </label>
                </div>
                
                <button 
                  type="button"
                  onClick={() => setIsAdminLogin(!isAdminLogin)}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  {isAdminLogin ? '返回用户登录' : '管理员登录'}
                </button>
              </div>
            )}
            
            {/* 提交按钮 */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  {isRegisterMode ? '注册中...' : '登录中...'}
                </div>
              ) : (
                isRegisterMode ? '註冊' : '登錄'
              )}
            </button>
          </form>
          
          {/* 切换模式链接 */}
          <div className="mt-6 text-center">
            {!isRegisterMode && !isAdminLogin && (
              <p className="text-sm text-blue-400">
                还没有账号?
                <button
                  onClick={() => setIsRegisterMode(true)}
                  className="font-medium text-blue-300 hover:text-blue-200 ml-1 transition-colors"
                  type="button"
                >
                  立即注册
                </button>
              </p>
            )}
            
            {isRegisterMode && (
              <p className="text-sm text-blue-400">
                已有账号?
                <button
                  onClick={() => setIsRegisterMode(false)}
                  className="font-medium text-blue-300 hover:text-blue-200 ml-1 transition-colors"
                  type="button"
                >
                  立即登录
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}