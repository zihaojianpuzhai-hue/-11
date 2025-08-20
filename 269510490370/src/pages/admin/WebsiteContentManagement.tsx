import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { quantumSecurityData } from '@/mock/quantumSecurityData';

// 保存内容到localStorage
const saveWebsiteContent = (content: typeof quantumSecurityData) => {
  localStorage.setItem('websiteContent', JSON.stringify(content));
};

// 从localStorage获取内容，没有则使用默认值
const getWebsiteContent = () => {
  const saved = localStorage.getItem('websiteContent');
  return saved ? JSON.parse(saved) : quantumSecurityData;
};

export default function WebsiteContentManagement() {
  const [content, setContent] = useState(getWebsiteContent());
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({...content});
  
  useEffect(() => {
    setFormData({...content});
  }, [content]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setContent(formData);
      saveWebsiteContent(formData);
      setIsEditing(false);
      toast.success('网站内容更新成功');
    } catch (error) {
      toast.error('更新失败，请重试');
      console.error(error);
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">网站内容管理</h2>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          {isEditing ? '取消编辑' : '编辑内容'}
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="brandName" className="block text-sm font-medium text-gray-700 mb-1">品牌名称</label>
              <input
                type="text"
                id="brandName"
                name="brandName"
                value={formData.brandName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="mainTitle" className="block text-sm font-medium text-gray-700 mb-1">主标题</label>
              <input
                type="text"
                id="mainTitle"
                name="mainTitle"
                value={formData.mainTitle}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="visionTitle" className="block text-sm font-medium text-gray-700 mb-1">愿景标题</label>
              <input
                type="text"
                id="visionTitle"
                name="visionTitle"
                value={formData.visionTitle}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="visionSubtitle" className="block text-sm font-medium text-gray-700 mb-1">愿景副标题</label>
              <textarea
                id="visionSubtitle"
                name="visionSubtitle"
                value={formData.visionSubtitle}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              ></textarea>
            </div>
            
            <div>
              <label htmlFor="technicalDescription" className="block text-sm font-medium text-gray-700 mb-1">技术描述</label>
              <textarea
                id="technicalDescription"
                name="technicalDescription"
                value={formData.technicalDescription}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              ></textarea>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                保存更改
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">品牌信息</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">品牌名称</p>
                  <p className="font-medium">{content.brandName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">主标题</p>
                  <p className="font-medium">{content.mainTitle}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">愿景与技术</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">愿景标题</p>
                  <p className="font-medium">{content.visionTitle}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">愿景副标题</p>
                  <p className="font-medium">{content.visionSubtitle}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">技术描述</p>
                  <p className="font-medium">{content.technicalDescription}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">合规认证</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {content.complianceCertifications.map((cert, index) => (
                  <div key={index} className="bg-white p-3 rounded border border-gray-200">
                    <p className="font-medium">{cert.country}</p>
                    <p className="text-sm text-gray-500">{cert.certification}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}