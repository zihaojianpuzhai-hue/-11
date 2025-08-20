import { format } from 'date-fns';

// 生成不同时间周期的日期数据
export const generateTimeData = (period: '1h' | '1d' | '1w' | '1m' = '1m') => {
  const timeData = [];
  const now = new Date();
  
  switch (period) {
    case '1h':
      // 过去24小时，每小时数据
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now);
        time.setHours(now.getHours() - i);
        timeData.push(format(time, 'HH:mm'));
      }
      break;
    case '1d':
      // 过去24小时，每小时数据
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now);
        time.setHours(now.getHours() - i);
        timeData.push(format(time, 'HH:mm'));
      }
      break;
    case '1w':
      // 过去7天，每天数据
      for (let i = 6; i >= 0; i--) {
        const time = new Date(now);
        time.setDate(now.getDate() - i);
        timeData.push(format(time, 'MM-dd'));
      }
      break;
    case '1m':
    default:
      // 过去30天，每天数据
      for (let i = 29; i >= 0; i--) {
        const time = new Date(now);
        time.setDate(now.getDate() - i);
        timeData.push(format(time, 'MM-dd'));
      }
      break;
  }
  
  return timeData;
};

// 生成模拟价格数据 - 与MANA币波动模式高度一致
export const generatePriceData = (period: '1h' | '1d' | '1w' | '1m' = '1m') => {
  const timeLabels = generateTimeData(period);
  const basePrice = 0.7; // 基础价格，设置为0.7左右
  const volatility = 0.1; // 增加整体波动范围，使价格变化更明显
  const manaLikeVolatility = 0.05; // 增加MANA币特有的波动系数
  
  // 根据不同周期调整波动频率
  const volatilityFactor = {
    '1h': 1.5,  // 小时线波动更大
    '1d': 1.0,
    '1w': 0.8,  // 周线波动相对平稳
    '1m': 0.6   // 月线波动最平稳
  }[period];
  
  let previousPrice = basePrice;
  
  return timeLabels.map((label, index) => {
    // 生成类似MANA币的价格波动模式
    // MANA币特点：小幅频繁波动，偶尔有较大波动，价格有记忆性(趋势延续性)
    let randomChange;
    
    // 10%的概率生成较大波动，模拟MANA币特性
    if (Math.random() < 0.1) {
      randomChange = (Math.random() - 0.5) * volatility * 4 * volatilityFactor;
    } else {
      // 加入趋势延续性，使价格变动更接近真实市场行为
      const trendContinuity = previousPrice > basePrice ? 0.01 : -0.01;
      randomChange = ((Math.random() - 0.5) * manaLikeVolatility * 2 + trendContinuity) * volatilityFactor;
    }
    
    // 添加微弱的市场趋势
    const trendFactor = (Math.sin(index * 0.1) * 0.02) * volatilityFactor;
    
    let price = previousPrice + trendFactor + randomChange;
    
    // 确保价格不会偏离0.7太远
    if (price < 0.6 || price > 0.8) {
      // 价格偏离过大时拉回
      price = previousPrice - randomChange;
    }
    
    previousPrice = price;
    
    // 生成与价格变动相关的成交量 - 价格波动大时成交量增加
    const volumeBase = 500000;
    const volumeVolatility = Math.abs(randomChange) * 10000000;
    const volume = Math.floor(volumeBase + volumeVolatility + Math.random() * 200000);
    
    return {
      time: label,
      price: parseFloat(price.toFixed(4)), // 保留4位小数，更精确地显示价格变动
      volume: volume
    };
  });
};

export const priceData = generatePriceData();

// 获取最新价格和24小时变化
export const getLatestPriceInfo = (data = priceData) => {
  const latestPrice = data[data.length - 1].price;
  const previousPrice = data[data.length - 2].price;
  const change = latestPrice - previousPrice;
  const changePercent = ((change / previousPrice) * 100).toFixed(4); // 加密货币需要更多小数位显示百分比变动
  
  return {
    price: latestPrice,
    change: parseFloat(change.toFixed(4)),
    changePercent: parseFloat(changePercent),
    isUp: change >= 0
  };
};