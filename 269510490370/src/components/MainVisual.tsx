import { useQuantumSecurityData } from '@/mock/quantumSecurityData';

export default function MainVisual() {
  const quantumSecurityData = useQuantumSecurityData();
  
  return (
    <section className="relative w-full py-8 px-4 md:px-8 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
          {/* 左侧：安全威胁 */}
          <div className="w-full md:w-1/2 relative rounded-lg overflow-hidden border border-blue-400/30 shadow-[0_0_30px_rgba(0,255,255,0.15)]">
          <div className="aspect-video bg-blue-900 relative">
            {/* 安全威胁图像 */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-blue-900 opacity-70"></div>
            <div className="absolute inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/599685629217068/photo_2025-08-10_11-12-38_20250810111307.jpg')] bg-cover bg-center mix-blend-overlay"></div>
              
              {/* 红色警告标志 */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <polygon 
                      points="50,10 90,90 10,90" 
                      fill="none" 
                      stroke="#ff3333" 
                      strokeWidth="4" 
                    />
                    <polygon 
                      points="50,20 80,80 20,80" 
                      fill="#ff3333" 
                      opacity="0.8"
                    />
                    <line 
                      x1="50" y1="35" x2="50" y2="60" 
                      stroke="white" 
                      strokeWidth="6" 
                      strokeLinecap="round"
                    />
                    <circle 
                      cx="50" cy="70" r="5" 
                      fill="white"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4 text-center">
              <h3 className="text-xl font-bold text-white">{quantumSecurityData.securityThreatTitle}</h3>
            </div>
          </div>
          
          {/* 中间箭头按钮 */}
          <div className="w-full md:w-auto flex justify-center">
          <button 
            className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 flex items-center gap-2"
            onClick={() => window.location.href = 'https://btc-ex.net'}
          >
            {quantumSecurityData.securityButtonText} 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
          
          {/* 右侧：安全解决方案 */}
          <div className="w-full md:w-1/2 relative rounded-lg overflow-hidden border border-blue-400/30 shadow-[0_0_30px_rgba(0,255,255,0.15)]">
            <div className="aspect-video bg-blue-900 relative">
              {/* 蓝色安全球体 - 使用背景色块代替 */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-teal-900 opacity-70"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3/4 h-3/4 relative">
                  {/* 六边形球体效果 */}
                  <div className="absolute inset-0 rounded-full bg-blue-600 opacity-60 blur-lg animate-pulse"></div>
                  <div className="absolute inset-4 rounded-full bg-blue-700 opacity-80 flex items-center justify-center">
                    <div className="text-4xl font-bold text-white drop-shadow-lg">{quantumSecurityData.brandName}</div>
                  </div>
                  {/* 发光点效果 */}
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i}
                      className="absolute w-2 h-2 bg-white rounded-full"
                      style={{
                        top: `${Math.sin(i * Math.PI / 6) * 45 + 50}%`,
                        left: `${Math.cos(i * Math.PI / 6) * 45 + 50}%`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 text-center">
              <h3 className="text-xl font-bold text-white">{quantumSecurityData.securitySolutionTitle}</h3>
            </div>
          </div>
        </div>
        
        {/* 技术描述 */}
        <div className="mt-8 text-center">
          <p className="text-white text-lg md:text-xl max-w-3xl mx-auto">
            {quantumSecurityData.technicalDescription}
          </p>
        </div>
      </div>
    </section>
  );
}