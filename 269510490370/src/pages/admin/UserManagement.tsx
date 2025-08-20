import { useState, useEffect } from 'react';
import { getUsers, saveUser } from '@/components/LoginModal';
import { toast } from 'sonner';

export default function UserManagement() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{username: string, data: any} | null>(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  
  // 加载用户数据
  const loadUsers = () => {
    setLoading(true);
    try {
      const usersData = getUsers();
      // 转换为数组以便渲染
      const usersArray = Object.entries(usersData).map(([username, data]) => ({
        username,
        ...data,
        role: data.role || 'user' // 默认角色为普通用户
      }));
      
      // 应用搜索过滤
      const filteredUsers = searchTerm 
        ? usersArray.filter(user => 
            user.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : usersArray;
        
      setUsers(filteredUsers);
    } catch (error) {
      toast.error('加载用户失败');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    loadUsers();
  }, [searchTerm]);
  
  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 打开编辑用户模态框
  const handleEditUser = (username: string, data: any) => {
    setCurrentUser({ username, data });
    setFormData({
      username,
      email: data.email || '',
      password: '' // 不显示现有密码
    });
    setIsEditModalOpen(true);
    setIsAddModalOpen(false);
  };
  
  // 打开添加用户模态框
  const handleAddUser = () => {
    setCurrentUser(null);
    setFormData({
      username: '',
      email: '',
      password: ''
    });
    setIsAddModalOpen(true);
    setIsEditModalOpen(false);
  };
  
  // 删除用户
  const handleDeleteUser = (username: string) => {
    if (username === 'demo' || username === 'admin') {
      toast.error('系统用户不能删除');
      return;
    }
    
    if (window.confirm(`确定要删除用户 "${username}" 吗？`)) {
      try {
        const users = getUsers();
        if (users[username]) {
          delete users[username];
          localStorage.setItem('xlexUsers', JSON.stringify(users));
          toast.success(`用户 "${username}" 删除成功`);
          loadUsers(); // 重新加载用户列表
        } else {
          toast.error('用户不存在');
        }
      } catch (error) {
        toast.error('删除用户失败');
        console.error(error);
      }
    }
  };
  
  // 提交用户表单（添加或编辑）
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isAddModalOpen && (!formData.username || !formData.email || !formData.password)) {
      toast.error('用户名、邮箱和密码不能为空');
      return;
    }
    
    try {
      const users = getUsers();
      
      if (isAddModalOpen) {
        // 添加新用户
        if (users[formData.username]) {
          toast.error('用户名已存在');
          return;
        }
        
        saveUser(formData.username, {
          email: formData.email,
          password: formData.password,
          role: 'user' // 新用户默认为普通用户
        });
        toast.success(`用户 "${formData.username}" 添加成功`);
      } else if (isEditModalOpen && currentUser) {
        // 编辑现有用户
        const updatedData = {
          ...currentUser.data,
          email: formData.email || currentUser.data.email,
          ...(formData.password && { password: formData.password })
        };
        
        saveUser(currentUser.username, updatedData);
        toast.success(`用户 "${currentUser.username}" 更新成功`);
      }
      
      // 关闭模态框并重新加载数据
      setIsEditModalOpen(false);
      setIsAddModalOpen(false);
      loadUsers();
    } catch (error) {
      toast.error('操作失败，请重试');
      console.error(error);
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">用户管理</h2>
        <div className="flex items-center">
          <div className="relative mr-4">
            <input
              type="text"
              placeholder="搜索用户..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
            <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
          <button 
            onClick={handleAddUser}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-plus mr-2"></i>添加用户
          </button>
        </div>
      </div>
      
      {/* 用户表格 */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用户名</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">邮箱</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">角色</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>加载中...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                  暂无用户数据
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.username}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{user.username}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.role === 'admin' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role === 'admin' ? '管理员' : '普通用户'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => handleEditUser(user.username, user)}
                      className="text-blue-600 hover:text-blue-900 mr-4"
                    >
                      编辑
                    </button>
                    <button 
                      onClick={() => handleDeleteUser(user.username)}
                      className="text-red-600 hover:text-red-900"
                      disabled={user.username === 'demo' || user.username === 'admin'}
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* 添加/编辑用户模态框 */}
      {(isEditModalOpen || isAddModalOpen) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md overflow-hidden transform transition-all">
            {/* Modal header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                {isAddModalOpen ? '添加新用户' : `编辑用户: ${currentUser?.username}`}
              </h2>
              <button 
                onClick={() => {
                  setIsEditModalOpen(false);
                  setIsAddModalOpen(false);
                }}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            {/* Modal body */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* 用户名（添加时可编辑，编辑时不可编辑） */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">用户名 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    disabled={!isAddModalOpen}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 ${
                      !isAddModalOpen ? 'bg-gray-50 cursor-not-allowed' : ''
                    }`}
                    required
                  />
                </div>
                
                {/* 邮箱 */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">邮箱 <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                {/* 密码 */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    {isAddModalOpen ? '密码 <span className="text-red-500">*</span>' : '密码（留空则不修改）'}
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder={isAddModalOpen ? "输入密码" : "输入新密码"}
                    required={isAddModalOpen}
                  />
                </div>
                
                {/* 提交按钮 */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditModalOpen(false);
                      setIsAddModalOpen(false);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    {isAddModalOpen ? '添加用户' : '更新用户'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}