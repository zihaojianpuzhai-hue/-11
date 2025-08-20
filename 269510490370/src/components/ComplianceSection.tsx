import { useQuantumSecurityData } from '@/mock/quantumSecurityData';

export default function ComplianceSection() {
  const quantumSecurityData = useQuantumSecurityData();
  const { complianceTitle, complianceSubtitle, complianceCertifications, brandName } = quantumSecurityData;
  
  return (
    <section className="relative w-full py-16 px-4 bg-blue-950 overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.3),transparent_70%)]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{complianceTitle}</h2>
          <p className="text-xl text-blue-100">{complianceSubtitle}</p>
        </div>
        
        {/* 地球和认证环绕效果 */}
        <div className="relative w-full max-w-4xl mx-auto aspect-square max-h-[600px]">
          {/* 地球背景 */}
          <div className="absolute inset-0 rounded-full bg-blue-800 overflow-hidden border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.3)]">
            <div className="absolute inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/599685629217068/photo_2025-08-10_11-12-41_20250810111307.jpg')] bg-cover bg-center opacity-60"></div>
            <div className="absolute inset-0 bg-blue-900/50"></div>
          </div>
          
          {/* 金色环绕带 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full rounded-full border-4 border-yellow-500/30 border-t-transparent animate-spin-slow"></div>
            <div className="absolute w-4/5 h-4/5 rounded-full border-4 border-yellow-500/20 border-b-transparent animate-spin-reverse-slow"></div>
          </div>
          
          {/* 中央品牌标志 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1/3 h-1/3 rounded-full bg-blue-700/80 flex items-center justify-center border border-blue-400/50 shadow-[0_0_30px_rgba(59,130,246,0.5)]">
              <div className="text-4xl font-bold text-white">{brandName}</div>
            </div>
          </div>
          
          {/* 认证证书 */}
          <div className="absolute inset-0">
            {complianceCertifications.map((cert, index) => (
              <div 
                key={index}
                className="absolute w-32 md:w-40 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-blue-400/30 shadow-[0_0_15px_rgba(59,130,246,0.3)] transform transition-transform hover:scale-105"
                style={{
                  top: `${50 + Math.sin(index * Math.PI / 3) * 35}%`,
                  left: `${50 + Math.cos(index * Math.PI / 3) * 35}%`,
                  transform: `translate(-50%, -50%) rotate(${index * 60}deg)`,
                }}
              >
                <div className="transform rotate-[-60deg] text-center">
                  <div className="text-sm font-bold text-white mb-1">{cert.country}</div>
                  <div className="text-xs text-blue-100">{cert.certification}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}