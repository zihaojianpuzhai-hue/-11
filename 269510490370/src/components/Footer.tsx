import { Link } from 'react-router-dom';
import { quantumSecurityData } from '@/mock/quantumSecurityData';
import { useState } from 'react';
import SuggestionModal from './SuggestionModal';

export default function Footer() {
  const [isSuggestionModalOpen, setIsSuggestionModalOpen] = useState(false);
  
  const handleSuggestionClick = () => {
    setIsSuggestionModalOpen(true);
  };
  return (
    <footer className="relative w-full py-8 px-4 bg-blue-950 border-t border-blue-800">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-white font-bold text-xl mb-4 md:mb-0">
            {quantumSecurityData.brandName}
          </div>
          
           <div className="flex flex-wrap justify-center gap-6 mb-4 md:mb-0">
            <Link to="/about" className="text-blue-300 hover:text-white transition-colors">关于我们</Link>
            <Link to="/product" className="text-blue-300 hover:text-white transition-colors">产品介绍</Link>
            <Link to="/security" className="text-blue-300 hover:text-white transition-colors">安全中心</Link>
             <Link to="/developer" className="text-blue-300 hover:text-white transition-colors">开发者文档</Link>
            <button className="text-blue-300 hover:text-white transition-colors" onClick={handleSuggestionClick}>提供建议</button>
          </div>
          
          <div className="text-blue-400 text-sm">
            © {new Date().getFullYear()} XLEX. 保留所有权利.
          </div>
        </div>
      </div>
      
      {/* 建议模态框 */}
      <SuggestionModal 
        isOpen={isSuggestionModalOpen} 
        onClose={() => setIsSuggestionModalOpen(false)} 
      />
    </footer>
  );
}