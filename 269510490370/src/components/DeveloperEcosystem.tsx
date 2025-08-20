import { useQuantumSecurityData } from '@/mock/quantumSecurityData';

import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { useContext } from 'react';

export default function DeveloperEcosystem() {
  const quantumSecurityData = useQuantumSecurityData();
  const { developerEcosystemTitle, developerEcosystemSubtitle } = quantumSecurityData;
  const { isAuthenticated } = useContext(AuthContext);

  
  const handleVisitDeveloperCenter = () => {
    if (!isAuthenticated) {
      toast.error('请先登录');
      return;
    }
    toast.error('无权限访问');
    return;
    // 实际项目中这里应该跳转到开发者中心
    // window.location.href = '/developer';
  };
  
  return (
    <section className="relative w-full py-16 px-4 bg-blue-900 overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(120,50,255,0.3),transparent_70%)]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{developerEcosystemTitle}</h2>
          <p className="text-xl text-blue-100">{developerEcosystemSubtitle}</p>
        </div>
        
        <div className="relative rounded-xl overflow-hidden border border-purple-400/30 shadow-[0_0_30px_rgba(120,50,255,0.2)]">
          <div className="aspect-video bg-blue-900 relative">
            <div className="absolute inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/599685629217068/photo_2025-08-10_11-12-44_20250810111306.jpg')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/70 to-transparent"></div>
            
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-full md:w-1/2">
                  <h3 className="text-2xl font-bold text-white mb-3">开发者工具套件</h3>
                  <ul className="space-y-2 text-blue-100">
                    <li className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-green-400"></i>
                      <span>完整API接口文档</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-green-400"></i>
                      <span>智能合约模板库</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-green-400"></i>
                      <span>测试网环境</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-green-400"></i>
                      <span>8种编程语言支持</span>
                    </li>
                  </ul>
                  
                   <button 
                     className="mt-6 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform transition duration-300 hover:scale-105"
                     onClick={handleVisitDeveloperCenter}
                   >
                     訪問開發者中心
                   </button>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </div>
     </section>
   );
 }