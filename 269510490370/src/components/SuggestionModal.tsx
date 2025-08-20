import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { cn } from '@/lib/utils';

interface SuggestionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// 表单验证schema
const suggestionSchema = z.object({
  suggestionType: z.string().min(1, '请选择建议类型'),
  description: z.string().min(10, '请提供至少10个字符的描述'),
  contactEmail: z.string().email('请输入有效的邮箱地址').optional()
});

export default function SuggestionModal({ isOpen, onClose }: SuggestionModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 表单状态
  const [formData, setFormData] = useState({
    suggestionType: '',
    description: '',
    contactEmail: ''
  });
  
  // 表单错误
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  // 建议类型选项
  const suggestionTypes = [
    { value: '', label: '请选择建议类型' },
    { value: 'product', label: '产品功能建议' },
    { value: 'ui', label: '界面优化建议' },
    { value: 'security', label: '安全问题反馈' },
    { value: 'performance', label: '性能优化建议' },
    { value: 'other', label: '其他建议' }
  ];
  
  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // 清除对应字段的错误
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证表单
    try {
      suggestionSchema.parse(formData);
      
      // 模拟API提交
      setIsSubmitting(true);
      
      setTimeout(() => {
        // 模拟成功提交
        toast.success('感谢您的建议！我们会认真考虑并回复您。');
        onClose();
        setFormData({
          suggestionType: '',
          description: '',
          contactEmail: ''
        });
        setIsSubmitting(false);
      }, 1500);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        error.errors.forEach(err => {
          errors[err.path[0]] = err.message;
        });
        setFormErrors(errors);
      }
    }
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-blue-950 border border-blue-800 rounded-xl w-full max-w-md overflow-hidden transform transition-all">
        
        {/* Modal header */}
        <div className="flex justify-between items-center p-6 border-b border-blue-800">
          <h2 className="text-2xl font-bold text-white">
            提供建议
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
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 建议类型 */}
            <div>
              <label htmlFor="suggestionType" className="block text-sm font-medium text-blue-300 mb-1">建议类型 <span className="text-red-400">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-solid fa-lightbulb text-blue-400"></i>
                </div>
                <select
                  id="suggestionType"
                  name="suggestionType"
                  value={formData.suggestionType}
                  onChange={handleInputChange}
                  className={cn(
                    "w-full pl-10 pr-4 py-3 bg-blue-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white",
                    formErrors.suggestionType ? "border-red-500" : "border-blue-800"
                  )}
                  required
                >
                  {suggestionTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              {formErrors.suggestionType && (
                <p className="mt-1 text-red-400 text-sm">{formErrors.suggestionType}</p>
              )}
            </div>
            
            {/* 详细描述 */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-blue-300 mb-1">建议描述 <span className="text-red-400">*</span></label>
              <div className="relative">
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className={cn(
                    "w-full pl-4 pr-4 py-3 bg-blue-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white resize-none",
                    formErrors.description ? "border-red-500" : "border-blue-800"
                  )}
                  placeholder="请详细描述您的建议..."
                  required
                ></textarea>
              </div>
              {formErrors.description && (
                <p className="mt-1 text-red-400 text-sm">{formErrors.description}</p>
              )}
            </div>
            
            {/* 联系方式 */}
            <div>
              <label htmlFor="contactEmail" className="block text-sm font-medium text-blue-300 mb-1">联系方式（选填）</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-solid fa-envelope text-blue-400"></i>
                </div>
                <input
                  type="email"
                  id="contactEmail"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleInputChange}
                  className={cn(
                    "w-full pl-10 pr-4 py-3 bg-blue-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-blue-500",
                    formErrors.contactEmail ? "border-red-500" : "border-blue-800"
                  )}
                  placeholder="您的邮箱地址（选填，方便我们回复您）"
                />
              </div>
              {formErrors.contactEmail && (
                <p className="mt-1 text-red-400 text-sm">{formErrors.contactEmail}</p>
              )}
            </div>
            
            {/* 提交按钮 */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  提交中...
                </div>
              ) : (
                <div className="flex items-center">
                  <i className="fa-solid fa-paper-plane mr-2"></i>
                  提交建议
                </div>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}