import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { z } from 'zod';
import { cn } from '@/lib/utils';

export default function SecurityCenter() {
  const navigate = useNavigate();
  
  // 举报模态框状态
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 表单状态
  const [formData, setFormData] = useState({
    issueType: '',
    description: '',
    contactEmail: ''
  });
  
  // 表单错误
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  // 安全问题类型选项
  const issueTypes = [
    { value: '', label: '请选择问题类型' },
    { value: 'phishing', label: '钓鱼网站' },
    { value: 'malware', label: '恶意软件' },
    { value: 'account_theft', label: '账户被盗' },
    { value: 'scam', label: '诈骗行为' },
    { value: 'other', label: '其他安全问题' }
  ];
  
  // 表单验证schema
  const reportSchema = z.object({
    issueType: z.string().min(1, '请选择问题类型'),
    description: z.string().min(10, '请提供至少10个字符的描述'),
    contactEmail: z.string().email('请输入有效的邮箱地址').optional()
  });
  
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
      reportSchema.parse(formData);
      
      // 模拟API提交
      setIsSubmitting(true);
      
      setTimeout(() => {
        // 模拟成功提交
        toast.success('安全问题举报已提交，我们将尽快处理。');
        setIsReportModalOpen(false);
        setFormData({
          issueType: '',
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
  
  return (
    <div className="min-h-screen bg-blue-900 text-white flex flex-col">
      <Header />
      
      <div className="container mx-auto px-4 py-16 flex-grow">
         <button 
            onClick={() => navigate('/')}
            className="text-blue-300 hover:text-white mb-8 flex items-center transition-colors"
          >
            <i className="fa-solid fa-arrow-left mr-2"></i> 返回首页
          </button>
        
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-white mb-8">安全中心</h1>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">量子安全防護</h2>
              <p className="text-blue-200 mb-6 leading-relaxed">
                XLEX採用多層次安全架構，結合先進的量子抗性加密技術和嚴格的安全審計流程，確保用戶資產和數據的絕對安全。我們的安全團隊由世界頂級的網絡安全專家和加密學家組成，持續監控和防範各種潛在威脅。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-900/60 rounded-lg p-4">
                  <h3 className="font-bold text-white mb-2 flex items-center">
                    <i className="fa-solid fa-lock text-green-400 mr-2"></i>
                    256位加密
                  </h3>
                  <p className="text-blue-300 text-sm">先進的橢圓曲線加密技術，提供銀行級安全保障</p>
                </div>
                <div className="bg-blue-900/60 rounded-lg p-4">
                  <h3 className="font-bold text-white mb-2 flex items-center">
                    <i className="fa-solid fa-shield-alt text-green-400 mr-2"></i>
                    量子抗性
                  </h3>
                  <p className="text-blue-300 text-sm">基於格的加密算法，防禦未來量子計算攻擊</p>
                </div>
                <div className="bg-blue-900/60 rounded-lg p-4">
                  <h3 className="font-bold text-white mb-2 flex items-center">
                    <i className="fa-solid fa-check-circle text-green-400 mr-2"></i>
                    第三方審計
                  </h3>
                  <p className="text-blue-300 text-sm">定期由獨立安全公司進行全面安全審計</p>
                </div>
                <div className="bg-blue-900/60 rounded-lg p-4">
                  <h3 className="font-bold text-white mb-2 flex items-center">
                    <i className="fa-solid fa-bug text-green-400 mr-2"></i>
                    漏洞獎勵
                  </h3>
                  <p className="text-blue-300 text-sm">高達100萬美元的漏洞發現獎勵計劃</p>
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-6">安全最佳實踐</h2>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg mb-8">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="text-green-400 mr-3 mt-1">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="text-blue-200">使用強密碼，並定期更換。建議使用密碼管理器生成和存儲複雜密碼。</p>
                </li>
                <li className="flex items-start">
                  <div className="text-green-400 mr-3 mt-1">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="text-blue-200">開啟雙因素認證(2FA)，特別是谷歌驗證器或硬件錢包認證。</p>
                </li>
                <li className="flex items-start">
                  <div className="text-green-400 mr-3 mt-1">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="text-blue-200">僅從官方渠道下載XLEX錢包和應用程序，警惕釣魚網站和惡意軟件。</p>
                </li>
                <li className="flex items-start">
                  <div className="text-green-400 mr-3 mt-1">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="text-blue-200">定期檢查賬戶活動，如發現異常交易，立即聯繫客服並凍結賬戶。</p>
                </li>
                <li className="flex items-start">
                  <div className="text-green-400 mr-3 mt-1">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="text-blue-200">不要輕易點擊來歷不明的鏈接，特別是在電子郵件和即時通訊工具中。</p>
                </li>
              </ul>
            </div>
            
            <div className="bg-red-900/30 border border-red-700 rounded-xl p-6 shadow-lg">
              <h3 className="font-bold text-white mb-3 flex items-center">
                <i className="fa-solid fa-exclamation-triangle text-red-400 mr-2"></i>
                安全警告
              </h3>
              <p className="text-red-300 mb-4">
                XLEX團隊永遠不會通過電子郵件或任何即時通訊工具要求用戶提供密碼、私鑰或其他敏感信息。如收到此類請求，請立即舉報。
              </p>
              <button 
                className="text-white bg-red-600 hover:bg-red-700 py-2 px-4 rounded transition-colors text-sm"
                onClick={() => setIsReportModalOpen(true)}
              >
                舉報安全問題
              </button>
             
             {/* 安全问题举报模态框 */}
             {isReportModalOpen && (
               <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                 <motion.div
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   className="bg-blue-950 border border-blue-800 rounded-xl w-full max-w-md overflow-hidden transform transition-all"
                 >
                   {/* Modal header */}
                   <div className="flex justify-between items-center p-6 border-b border-blue-800">
                     <h2 className="text-2xl font-bold text-white">
                       举报安全问题
                     </h2>
                     <button 
                       onClick={() => setIsReportModalOpen(false)}
                       className="text-blue-400 hover:text-white transition-colors"
                     >
                       <i className="fa-solid fa-times"></i>
                     </button>
                   </div>
                   
                   {/* Modal body */}
                   <div className="p-6">
                     <form onSubmit={handleSubmit} className="space-y-4">
                       {/* 问题类型 */}
                       <div>
                         <label htmlFor="issueType" className="block text-sm font-medium text-blue-300 mb-1">问题类型 <span className="text-red-400">*</span></label>
                         <div className="relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                             <i className="fa-solid fa-exclamation-triangle text-blue-400"></i>
                           </div>
                           <select
                             id="issueType"
                             name="issueType"
                             value={formData.issueType}
                             onChange={handleInputChange}
                             className={cn(
                               "w-full pl-10 pr-4 py-3 bg-blue-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white",
                               formErrors.issueType ? "border-red-500" : "border-blue-800"
                             )}
                             required
                           >
                             {issueTypes.map(type => (
                               <option key={type.value} value={type.value}>
                                 {type.label}
                               </option>
                             ))}
                           </select>
                         </div>
                         {formErrors.issueType && (
                           <p className="mt-1 text-red-400 text-sm">{formErrors.issueType}</p>
                         )}
                       </div>
                       
                       {/* 详细描述 */}
                       <div>
                         <label htmlFor="description" className="block text-sm font-medium text-blue-300 mb-1">详细描述 <span className="text-red-400">*</span></label>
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
                             placeholder="请详细描述您遇到的安全问题..."
                             required
                           ></textarea>
                         </div>
                         {formErrors.description && (
                           <p className="mt-1 text-red-400 text-sm">{formErrors.description}</p>
                         )}
                         <p className="text-xs text-blue-500 mt-1">请提供尽可能详细的信息，以便我们更好地处理您的举报</p>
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
                             placeholder="您的邮箱地址（选填）"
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
                         className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                       >
                         {isSubmitting ? (
                           <div className="flex items-center">
                             <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                             提交中...
                           </div>
                         ) : (
                           <div className="flex items-center">
                             <i className="fa-solid fa-flag mr-2"></i>
                             提交举报
                           </div>
                         )}
                       </button>
                     </form>
                     
                     <div className="mt-4 text-xs text-blue-400">
                       <p>
                         <i className="fa-solid fa-info-circle mr-1"></i>
                         我们重视您的安全反馈，所有举报信息将被严格保密。
                       </p>
                     </div>
                   </div>
                 </motion.div>
               </div>
             )}
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}