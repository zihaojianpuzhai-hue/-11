import Header from '@/components/Header';
import MainVisual from '@/components/MainVisual';
import VisionSection from '@/components/VisionSection';
import PriceChart from '@/components/PriceChart';
import ComplianceSection from '@/components/ComplianceSection';
import AnnouncementSection from '@/components/AnnouncementSection';
import DeveloperEcosystem from '@/components/DeveloperEcosystem';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-950 text-white overflow-x-hidden">
      {/* 背景效果 */}
      <div className="fixed inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/599685629217068/photo_2025-08-10_11-12-38_20250810111307.jpg')] bg-cover bg-center opacity-20"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.2),transparent_70%)]"></div>
      
      {/* 网格背景 */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(14,52,132,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(14,52,132,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      <div className="relative z-10">
        <Header />
        <MainVisual />
        <PriceChart />
        <AnnouncementSection />
        <VisionSection />
        <ComplianceSection />
        <DeveloperEcosystem />
        <Footer />
      </div>
    </div>
  );
}