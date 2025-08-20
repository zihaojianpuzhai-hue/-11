import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function AboutUs() {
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
            <h1 className="text-4xl font-bold text-white mb-8">關於我們</h1>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">XLEX 簡介</h2>
              <p className="text-blue-200 mb-4 leading-relaxed">
                XLEX成立於2023年，是一家專注於量子計算防護技術的區塊鏈科技公司。我們的使命是構建一個安全、高效、去中心化的價值互聯網，為全球用戶提供量子計算時代的安全保障。
              </p>
              <p className="text-blue-200 mb-4 leading-relaxed">
                我們的核心團隊由來自麻省理工學院、斯坦福大學、清華大學等頂尖學府的量子物理學家、計算機科學家和區塊鏈專家組成，擁有平均10年以上的相關領域經驗。
              </p>
            </div>
            
            <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">我們的願景</h2>
              <p className="text-blue-200 mb-4 leading-relaxed">
                面對即將到來的量子計算時代，現有的加密算法將面臨前所未有的安全威脅。XLEX致力於開發能夠抵禦量子計算攻擊的區塊鏈基礎設施，確保用戶的數字資產在未來依然安全無虞。
              </p>
              <p className="text-blue-200 leading-relaxed">
                我們相信，區塊鏈技術將重塑全球金融體系，而量子安全將成為這一變革的關鍵基石。通過持續的技術創新和開放合作，XLEX將推動區塊鏈行業向更安全、更可信的方向發展。
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg text-center">
                <div className="text-4xl text-blue-400 mb-4">
                  <i className="fa-solid fa-users"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">全球團隊</h3>
                <p className="text-blue-300">來自12個國家的100+技術專家</p>
              </div>
              
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg text-center">
                <div className="text-4xl text-blue-400 mb-4">
                  <i className="fa-solid fa-shield-alt"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">量子安全</h3>
                <p className="text-blue-300">領先的量子抗性加密技術</p>
              </div>
              
              <div className="bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg text-center">
                <div className="text-4xl text-blue-400 mb-4">
                  <i className="fa-solid fa-globe"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">全球社區</h3>
                <p className="text-blue-300">覆蓋100+國家的用戶群體</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}