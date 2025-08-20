import { useQuantumSecurityData } from '@/mock/quantumSecurityData';

export default function VisionSection() {
  const quantumSecurityData = useQuantumSecurityData();
  
  return (
    <section className="relative w-full py-16 px-4 bg-gradient-to-b from-blue-900 to-blue-950 overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/599685629217068/photo_2025-08-10_11-12-40_20250810111309.jpg')] bg-cover bg-center opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/80 to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{quantumSecurityData.visionTitle}</h2>
          <p className="text-xl text-blue-100 mb-8">{quantumSecurityData.visionSubtitle}</p>
          
          <div className="mt-12 relative rounded-xl overflow-hidden border border-blue-500/30 shadow-[0_0_40px_rgba(0,255,255,0.1)]">
            <div className="aspect-video bg-blue-900/50 relative">
              {/* 未来城市图像 - 使用背景图 */}
              <div className="absolute inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/599685629217068/photo_2025-08-10_11-12-40_20250810111309.jpg')] bg-cover bg-center"></div>
              
              {/* 发光效果 */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent"></div>
              
              {/* XLEX标志 */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
                {quantumSecurityData.brandName}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}