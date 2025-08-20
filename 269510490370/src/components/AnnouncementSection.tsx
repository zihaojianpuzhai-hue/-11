import { announcements } from '@/mock/announcementData';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

// 格式化日期显示
const formatDate = (dateString: string): string => {return formatDistanceToNow(new Date(dateString), { 
    addSuffix: true,
    locale: zhCN
  });
};

export default function AnnouncementSection() {
  const navigate = useNavigate();
  
  // 获取最新的3条公告
  const latestAnnouncements = [...announcements]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);
  
  return (
    <section className="relative w-full py-16 px-4 bg-blue-900 overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.15),transparent_70%)]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">最新公告</h2>
            <p className="text-blue-300">了解XLEX項目最新動態和重要更新</p>
          </div>
          
          <button 
            className="mt-4 md:mt-0 text-blue-400 hover:text-white flex items-center transition-colors"
            onClick={() => navigate('/announcements')}
          >
            查看全部公告 <i className="fa-solid fa-angle-right ml-2"></i>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestAnnouncements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-blue-800/40 backdrop-blur-sm border rounded-xl overflow-hidden shadow-lg hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                announcement.isImportant ? 'border-blue-500' : 'border-blue-700'
              }`}
              onClick={() => navigate(`/announcements/${announcement.id}`)}
            >
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white line-clamp-2">{announcement.title}</h3>
                  {announcement.isImportant && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">重要</span>
                  )}
                </div>
                
                <p className="text-blue-300 text-sm mb-4 line-clamp-3">{announcement.content}</p>
                
                <div className="flex justify-between items-center">
                  <span className="text-blue-400 text-xs">{formatDate(announcement.date)}</span>
                  <span className="text-blue-400 hover:text-white text-sm transition-colors">
                    阅读更多 <i className="fa-solid fa-angle-right ml-1"></i>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}