import { useParams, useNavigate } from 'react-router-dom';
import { announcements } from '@/mock/announcementData';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AnnouncementDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // 查找对应的公告
  const announcement = announcements.find(item => item.id === Number(id));
  
  // 如果公告不存在，显示404或返回列表
  if (!announcement) {
    return (
      <div className="min-h-screen bg-blue-900 text-white flex flex-col">
        <Header />
        <div className="container mx-auto px-4 py-16 flex-grow flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-4">公告不存在</h1>
          <p className="text-blue-300 mb-8">您請求的公告不存在或已被刪除</p>
          <button 
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            返回首页
          </button>
        </div>
        <Footer />
      </div>
    );
  }
  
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
        
        <div className="max-w-3xl mx-auto bg-blue-800/40 backdrop-blur-sm border border-blue-700 rounded-xl p-8 shadow-lg">
          {announcement.isImportant && (
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full mb-4 inline-block">
              重要公告
            </span>
          )}
          
          <h1 className="text-3xl font-bold text-white mb-6">
            {announcement.title}
          </h1>
          
          <div className="text-blue-400 text-sm mb-8 flex items-center">
            <i className="fa-solid fa-calendar mr-2"></i>
            {format(new Date(announcement.date), 'yyyy年MM月dd日', { locale: zhCN })}
          </div>
          
          <div className="text-blue-200 leading-relaxed space-y-4">
            <p className="text-lg">{announcement.content}</p>
            
            {/* 添加一些额外的模拟内容，使详情页更充实 */}
            <p>
              感谢您对XLEX项目的关注。我们将持续致力于提供更安全、更高效的区块链解决方案，
              为用户创造更大价值。如有任何疑问，请随时联系我们的客服团队。
            </p>
            
            <div className="pt-4 border-t border-blue-700 mt-6">
              <p className="text-blue-300 text-sm">
                <i className="fa-solid fa-info-circle mr-2"></i>
                本公告内容仅供参考，不构成任何投资建议。
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}