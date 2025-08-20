import { useNavigate } from 'react-router-dom';

import { toast } from 'sonner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function DeveloperDocumentation() {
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
            <h1 className="text-4xl font-bold text-white mb-8">開發者文檔</h1>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">XLEX開發者平台</h2>
              <p className="text-blue-200 mb-6 leading-relaxed">
                XLEX提供完整的開發者工具套件，幫助開發者輕鬆構建和部署基於量子安全區塊鏈的去中心化應用。我們的開放平臺支持多種編程語言和開發框架，並提供詳細的文檔和豐富的示例代碼，幫助開發者快速入門。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-900/60 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">
                    <i className="fa-solid fa-code text-blue-400"></i>
                  </div>
                  <h3 className="font-bold text-white mb-1">API接口</h3>
                  <p className="text-blue-300 text-sm">完整的RESTful API和WebSocket接口</p>
                </div>
                <div className="bg-blue-900/60 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">
                    <i className="fa-solid fa-cubes text-blue-400"></i>
                  </div>
                  <h3 className="font-bold text-white mb-1">智能合約</h3>
                  <p className="text-blue-300 text-sm">支持Solidity和Vyper語言</p>
                </div>
                <div className="bg-blue-900/60 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">
                    <i className="fa-solid fa-flask text-blue-400"></i>
                  </div>
                  <h3 className="font-bold text-white mb-1">測試網</h3>
                  <p className="text-blue-300 text-sm">免費的測試網環境和開發資源</p>
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-6">快速入門</h2>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg mb-8">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-white mb-2">1. 安裝開發工具</h3>
                  <pre className="bg-blue-900/80 p-3 rounded text-sm text-blue-300 overflow-x-auto">
{`# 安裝XLEX CLI
npm install -g xlex-cli

# 初始化開發環境
xlex init my-project
cd my-project`}
                  </pre>
                </div>
                
                <div>
                  <h3 className="font-bold text-white mb-2">2. 創建智能合約</h3>
                  <pre className="bg-blue-900/80 p-3 rounded text-sm text-blue-300 overflow-x-auto">
{`// contracts/MyContract.sol
pragma solidity ^0.8.0;

contract MyContract {
  string public message;
  
  constructor(string memory _message) {
    message = _message;
  }
  
  function setMessage(string memory _message) public {
    message = _message;
  }
}`}
                  </pre>
                </div>
                
                <div>
                  <h3 className="font-bold text-white mb-2">3. 編譯和部署</h3>
                  <pre className="bg-blue-900/80 p-3 rounded text-sm text-blue-300 overflow-x-auto">
{`# 編譯智能合約
xlex compile

# 部署到測試網
xlex deploy --network testnet`}
                  </pre>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-800/60 to-indigo-800/60 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg text-center">
              <h3 className="text-2xl font-bold text-white mb-4">開始構建你的量子安全DApp</h3>
              <p className="text-blue-200 mb-6 max-w-2xl mx-auto">
                加入XLEX開發者社區，與全球開發者一起構建量子安全的去中心化未來。我們提供豐富的學習資源和技術支持，幫助你快速掌握區塊鏈開發技能。
              </p>
               <button 
                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
                  onClick={() => {
                    toast.error('无权限访问');
                 }}
               >
                 訪問開發者中心
               </button>
             </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}