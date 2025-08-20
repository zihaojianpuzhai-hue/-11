import { ComposedChart, Area, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generatePriceData } from '@/mock/priceData';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useState, useEffect, useCallback } from 'react';

// 时间周期类型定义
type TimePeriod = '1h' | '1d' | '1w' | '1m';

// 格式化成交量显示
const formatVolume = (volume: number): string => {
  if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`;
  if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`;
  return volume.toString();
};

// 获取周期显示名称
const getPeriodName = (period: TimePeriod): string => {
  const names = { '1h': '1小时', '1d': '1天', '1w': '1周', '1m': '1个月' };
  return names[period];
};

export default function PriceChart() {
  // 状态管理
  const [period, setPeriod] = useState<TimePeriod>('1m');
  const [data, setData] = useState(generatePriceData(period));
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // 计算价格信息
  const priceInfo = useCallback((data: typeof data) => {
    if (data.length < 2) return { price: 0.7, change: 0, changePercent: 0, isUp: true, volume: 0 };
    
    const latest = data[data.length - 1];
    const prev = data[data.length - 2];
    const change = latest.price - prev.price;
    
    return {
      price: latest.price,
      change,
      changePercent: (change / prev.price) * 100,
      isUp: change >= 0,
      volume: Math.floor(data.reduce((sum, item) => sum + item.volume, 0) / data.length)
    };
  }, []);

  const { price, change, changePercent, isUp, volume } = priceInfo(data);

  // 加载价格数据
  const loadData = useCallback((selectedPeriod: TimePeriod) => {
    if (loading || period === selectedPeriod) return;
    
    setLoading(true);
    setTimeout(() => {
      setData(generatePriceData(selectedPeriod));
      setPeriod(selectedPeriod);
      setLoading(false);
      setLastUpdate(new Date());
      toast.success(`已加载${getPeriodName(selectedPeriod)}数据`);
    }, 800);
  }, [loading, period]);

  // 模拟实时价格更新
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev];
        const lastIdx = newData.length - 1;
        const lastItem = newData[lastIdx];
        
        // 生成价格波动
        const volatility = period === '1h' ? 0.01 : 0.005;
        const newPrice = parseFloat((lastItem.price + (Math.random() - 0.5) * volatility).toFixed(4));
        
        // 更新成交量
        const volChange = Math.floor(Math.random() * 50000 - 25000);
        const newVolume = Math.max(100000, lastItem.volume + volChange);
        
        newData[lastIdx] = { ...lastItem, price: newPrice, volume: newVolume };
        setLastUpdate(new Date());
        return newData;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [period]);

  return (
    <section className="relative w-full py-16 px-4 bg-blue-900 overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_70%)]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
      
      {/* 实时更新指示器 */}
      <div className="absolute top-6 right-6 text-sm text-blue-400 flex items-center bg-blue-900/70 px-3 py-1.5 rounded-full backdrop-blur-sm border border-blue-800">
        <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
        实时更新中
        <span className="ml-2 text-xs text-blue-300">(最后更新: {lastUpdate.toLocaleTimeString()})</span>
      </div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">XLEX 價格走勢</h2>
          <p className="text-xl text-blue-100">即時市場數據與歷史趨勢分析</p>
        </div>
        
        {/* 当前价格卡片 */}
        <AnimatePresence>
          <motion.div 
            key={period}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 rounded-xl p-6 shadow-lg w-full max-w-4xl mx-auto"
          >
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div>
                <p className="text-blue-300 text-lg mb-1">當前價格</p>
                <div className="flex items-baseline">
                  <span className="text-4xl md:text-5xl font-bold text-white">${price.toFixed(4)}</span>
                  <span className={`ml-3 text-xl font-semibold ${isUp ? 'text-green-400' : 'text-red-400'} flex items-center`}>
                    {isUp ? '+' : ''}{changePercent.toFixed(2)}%
                    <i className={`fa-solid ml-1 ${isUp ? 'fa-caret-up' : 'fa-caret-down'}`}></i>
                  </span>
                </div>
              </div>
              
              <div className="mt-4 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full md:w-auto justify-items-center">
                <div className="text-center">
                  <p className="text-blue-300 text-sm">{getPeriodName(period)}變化</p>
                  <p className={`text-lg font-semibold ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                    ${change > 0 ? '+' : ''}{change.toFixed(4)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-blue-300 text-sm">24小時高點</p>
                  <p className="text-lg font-semibold text-white">${(price + 0.02).toFixed(4)}</p>
                </div>
                <div className="text-center">
                  <p className="text-blue-300 text-sm">24小時低點</p>
                  <p className="text-lg font-semibold text-white">${(price - 0.02).toFixed(4)}</p>
                </div>
                <div className="text-center">
                  <p className="text-blue-300 text-sm">平均成交量</p>
                  <p className="text-lg font-semibold text-white">{formatVolume(volume)}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* 时间周期选择器 */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-800/30 backdrop-blur-sm border border-blue-700 rounded-full p-1 flex">
            {(['1h', '1d', '1w', '1m'] as TimePeriod[]).map(p => (
              <button
                key={p}
                onClick={() => loadData(p)}
                disabled={loading || period === p}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  period === p ? 'bg-blue-600 text-white' : 'text-blue-300 hover:text-white hover:bg-blue-700/50'
                } ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {getPeriodName(p)}
              </button>
            ))}
          </div>
        </div>
        
        {/* 价格与成交量图表 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-blue-800/30 backdrop-blur-sm border border-blue-700 rounded-xl p-4 md:p-6 shadow-lg"
        >
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3b4a6b" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#94a3b8" 
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: '#3b4a6b' }}
                  tickMargin={10}
                />
                <YAxis 
                  yAxisId="price"
                  stroke="#94a3b8" 
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: '#3b4a6b' }}
                  tickFormatter={v => `$${v.toFixed(4)}`}
                  domain={['auto', 'auto']}
                  tickMargin={10}
                />
                <YAxis 
                  yAxisId="volume"
                  orientation="right"
                  stroke="#64748b" 
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={formatVolume}
                  tickMargin={10}
                />
                
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', borderRadius: '8px', color: 'white' }}
                  itemStyle={{ color: '#e0f2fe' }}
                  labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
                  formatter={(value, name) => {
                    if (name === 'price') return [`$${parseFloat(value).toFixed(4)}`, '价格'];
                    if (name === 'volume') return [`${formatVolume(Number(value))}`, '成交量'];
                    return [value, name];
                  }}
                />
                
                {/* 价格区域图 */}
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3b82f6" 
                 fill="#3b82f6" fillOpacity={0.3} 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1000}
                  yAxisId="price"
                />
                
                {/* 成交量柱状图 */}
                <Bar
                  dataKey="volume"
                  fill="#10b981"
                  yAxisId="volume"
                  radius={[2, 2, 0, 0]}
                  animationDuration={1000}
                  barSize={6}
                />
                

              </ComposedChart>
            </ResponsiveContainer>
          </div>
          
          {/* 图表说明 */}
          <div className="mt-4 flex justify-between text-xs text-blue-400">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-sm mr-1"></div>
              成交量 ({formatVolume(volume)})
            </div>
            <div>數據來源: XLEX市場數據</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}