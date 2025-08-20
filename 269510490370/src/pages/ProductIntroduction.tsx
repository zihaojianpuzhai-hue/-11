import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function ProductIntroduction() {
  const navigate = useNavigate();
  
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
            <h1 className="text-4xl font-bold text-white mb-8">產品介紹</h1>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">XLEX 量子安全區塊鏈</h2>
              <p className="text-blue-200 mb-6 leading-relaxed">
                XLEX是全球首個專為抵禦量子計算攻擊而設計的企業級區塊鏈平台。我們的技術解決方案結合了先進的加密算法和創新的共識機制，為企業和個人用戶提供前所未有的安全保障。
              </p>
              
              <div className="relative rounded-lg overflow-hidden mb-6">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=blockchain%20technology%20illustration%20with%20quantum%20security%20elements%20blue%20theme&sign=0c5ab832f327aaa86191d208f3e3e69d" 
                  alt="XLEX區塊鏈技術架構" 
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-6">核心功能</h2>
            
            <div className="space-y-6 mb-8">
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg">
                <div className="flex items-start">
                  <div className="text-2xl text-blue-400 mr-4 mt-1">
                    <i className="fa-solid fa-shield-alt"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">量子抗性加密</h3>
                    <p className="text-blue-300">
                      基於格的加密算法和哈希簽名方案，能夠有效抵禦量子計算機的攻擊，確保數據在未來20年內依然安全。
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg">
                <div className="flex items-start">
                  <div className="text-2xl text-blue-400 mr-4 mt-1">
                    <i className="fa-solid fa-bolt"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">高性能交易</h3>
                    <p className="text-blue-300">
                      創新的共識機制和分片技術，使XLEX網絡能夠達到每秒10萬筆交易的處理能力，同時保持去中心化特性。
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg">
                <div className="flex items-start">
                  <div className="text-2xl text-blue-400 mr-4 mt-1">
                    <i className="fa-solid fa-code-branch"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">智能合約平台</h3>
                    <p className="text-blue-300">
                      支持圖靈完備的智能合約，開發者可以使用熟悉的編程語言構建去中心化應用，並輕鬆部署到XLEX網絡。
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg">
                <div className="flex items-start">
                  <div className="text-2xl text-blue-400 mr-4 mt-1">
                    <i className="fa-solid fa-exchange-alt"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">跨鏈互操作性</h3>
                    <p className="text-blue-300">
                      與主流區塊鏈網絡的無縫集成，支持資產和數據的跨鏈轉移，為用戶提供統一的區塊鏈體驗。
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-800/60 to-indigo-800/60 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg text-center">
              <h3 className="text-2xl font-bold text-white mb-4">準備好體驗量子安全的未來了嗎？</h3>
              <p className="text-blue-200 mb-6 max-w-2xl mx-auto">
                加入XLEX全球社區，與我們一起構建量子安全的區塊鏈生態系統。無論您是企業用戶還是開發者，我們都能為您提供合適的解決方案。
              </p>
               <button 
 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
 onClick={() => window.location.href = 'https://btc-ex.net'}
>
 開始使用 XLEX
</button>
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}