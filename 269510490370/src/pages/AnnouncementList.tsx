import { useNavigate } from 'react-router-dom';
import { announcements } from '@/mock/announcementData';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AnnouncementList() {
  const navigate = useNavigate();
  
  // 按日期排序，最新的在前
  const sortedAnnouncements = [...announcements].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  const handleAnnouncementClick = (id: number) => {
    navigate(`/announcements/${id}`);
  };
  
  return (
    <div className="min-h-screen bg-blue-900 text-white flex flex-col">
      <Header />
      
      <div className="container mx-auto px-4 py-16 flex-grow">
        <div className="flex items-center mb-8">
         <button 
            onClick={() => navigate('/')}
            className="text-blue-300 hover:text-white mr-4 transition-colors"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
           <h1 className="text-3xl font-bold">所有公告</h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {sortedAnnouncements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-blue-800/40 backdrop-blur-sm border rounded-xl overflow-hidden shadow-lg hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                announcement.isImportant 
                  ? 'border-blue-500' 
                  : 'border-blue-700'
              }`}
              onClick={() => handleAnnouncementClick(announcement.id)}
            >
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white line-clamp-2">
                    {announcement.title}
                  </h3>
                  {announcement.isImportant && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      重要
                    </span>
                  )}
                </div>
                
                <p className="text-blue-300 text-sm mb-4 line-clamp-3">
                  {announcement.content}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-blue-400 text-xs">
                    {format(new Date(announcement.date), 'yyyy年MM月dd日', { locale: zhCN })}
                  </span>
                  
                  <button className="text-blue-400 hover:text-white text-sm transition-colors">
                    阅读更多 <i className="fa-solid fa-angle-right ml-1"></i>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}