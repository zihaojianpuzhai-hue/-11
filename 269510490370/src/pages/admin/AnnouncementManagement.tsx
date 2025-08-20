import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { announcementManager, Announcement } from '@/mock/announcementData';
import { toast } from 'sonner';

export default function AnnouncementManagement() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentAnnouncement, setCurrentAnnouncement] = useState<Announcement | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    isImportant: false
  });
  
  const navigate = useNavigate();
  
  // 加载公告数据
  const loadAnnouncements = () => {
    setLoading(true);
    try {
      const result = announcementManager.getAnnouncements(currentPage);
      setAnnouncements(result.announcements);
      setTotalPages(result.totalPages);
    } catch (error) {
      toast.error('加载公告失败');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    loadAnnouncements();
  }, [currentPage]);
  
  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  // 打开添加公告模态框
  const handleAddAnnouncement = () => {
    setFormData({
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      isImportant: false
    });
    setIsAddModalOpen(true);
  };
  
  // 打开编辑公告模态框
  const handleEditAnnouncement = (announcement: Announcement) => {
    setCurrentAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      date: announcement.date,
      isImportant: announcement.isImportant
    });
    setIsEditModalOpen(true);
  };
  
  // 提交公告表单
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content) {
      toast.error('标题和内容不能为空');
      return;
    }
    
    try {
      if (isAddModalOpen) {
        // 添加新公告
        announcementManager.addAnnouncement(formData);
        toast.success('公告添加成功');
      } else if (isEditModalOpen && currentAnnouncement) {
        // 编辑现有公告
        announcementManager.updateAnnouncement(currentAnnouncement.id, formData);
        toast.success('公告更新成功');
      }
      
      // 关闭模态框并重新加载数据
      setIsAddModalOpen(false);
      setIsEditModalOpen(false);
      loadAnnouncements();
    } catch (error) {
      toast.error('操作失败，请重试');
      console.error(error);
    }
  };
  
  // 删除公告
  const handleDeleteAnnouncement = (id: number) => {
    if (window.confirm('确定要删除这条公告吗？')) {
      try {
        const success = announcementManager.deleteAnnouncement(id);
        if (success) {
          toast.success('公告删除成功');
          loadAnnouncements();
        } else {
          toast.error('删除失败，公告不存在');
        }
      } catch (error) {
        toast.error('删除失败，请重试');
        console.error(error);
      }
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">公告管理</h2>
        <button 
          onClick={handleAddAnnouncement}
          className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          <i className="fa-solid fa-plus mr-2"></i>添加公告
        </button>
      </div>
      
      {/* 公告表格 */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标题</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">重要性</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>加载中...
                </td>
              </tr>
            ) : announcements.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                  暂无公告数据
                </td>
              </tr>
            ) : (
              announcements.map((announcement) => (
                <tr key={announcement.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{announcement.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 line-clamp-1">{announcement.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{announcement.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      announcement.isImportant 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {announcement.isImportant ? '重要' : '普通'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => handleEditAnnouncement(announcement)}
                      className="text-blue-600 hover:text-blue-900 mr-4"
                    >
                      编辑
                    </button>
                    <button 
                      onClick={() => handleDeleteAnnouncement(announcement.id)}
                      className="text-red-600 hover:text-red-900"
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
      
      {/* 分页控件 */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                currentPage === 1 
                  ? 'text-gray-400 bg-gray-50 cursor-not-allowed' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="sr-only">上一页</span>
              <i className="fa-solid fa-chevron-left text-xs"></i>
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium ${
                  currentPage === i + 1
                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {i + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                currentPage === totalPages 
                  ? 'text-gray-400 bg-gray-50 cursor-not-allowed' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="sr-only">下一页</span>
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </button>
          </nav>
        </div>
      )}
      
      {/* 添加/编辑公告模态框 */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl overflow-hidden transform transition-all">
            {/* Modal header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                {isAddModalOpen ? '添加新公告' : '编辑公告'}
              </h2>
              <button 
                onClick={() => {
                  setIsAddModalOpen(false);
                  setIsEditModalOpen(false);
                }}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            {/* Modal body */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* 标题 */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">公告标题 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                {/* 内容 */}
                <div>
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">公告内容 <span className="text-red-500">*</span></label>
                  <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  ></textarea>
                </div>
                
                {/* 日期 */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                {/* 是否重要 */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isImportant"
                    name="isImportant"
                    checked={formData.isImportant}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="isImportant" className="ml-2 block text-sm text-gray-700">
                    标记为重要公告
                  </label>
                </div>
                
                {/* 提交按钮 */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddModalOpen(false);
                      setIsEditModalOpen(false);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    {isAddModalOpen ? '添加公告' : '更新公告'}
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