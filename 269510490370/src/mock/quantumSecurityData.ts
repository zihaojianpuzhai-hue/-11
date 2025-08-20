import { useEffect, useState } from 'react';

// 获取本地存储的网站内容，没有则使用默认值
export const getQuantumSecurityData = () => {
  if (typeof window === 'undefined') {
    return defaultQuantumSecurityData;
  }
  
  const saved = localStorage.getItem('websiteContent');
  return saved ? JSON.parse(saved) : defaultQuantumSecurityData;
};

// 默认数据
const defaultQuantumSecurityData = {
  brandName: "XLEX",
  mainTitle: "量子級安全·無懈可擊",
  securityThreatTitle: "當前安全威脅",
  securitySolutionTitle: "XLEX量子安全防護",
  securityButtonText: "加入XLEX",
  technicalDescription: "256位橢圓曲線加密+SHA-3哈希算法 防禦當前所有已知攻擊手段",
  visionTitle: "驅動全球價值互聯網",
  visionSubtitle: "2030年願景：每秒處理100萬筆交易，覆蓋全球90%人口",
  complianceTitle: "全球監管·合規運營",
  complianceSubtitle: "已通過ISO 27001信息安全認證與PCI DSS支付安全認證",
  complianceCertifications: [
    { country: "欧盟", certification: "MICA合规" },
    { country: "美国", certification: "MSB牌照" },
    { country: "新加坡", certification: "MAS标准" },
    { country: "日本", certification: "JFSA登记" },
    { country: "阿联酋", certification: "VARA许可" },
    { country: "瑞士", certification: "FINMA合规" },
  ],
  developerEcosystemTitle: "開放生態·共建未來",
  developerEcosystemSubtitle: "開發者工具：API接口/智能合約模板/測試網，已支持8種編程語言",
};

// 自定义Hook，用于获取和监听网站内容变化
export function useQuantumSecurityData() {
  const [data, setData] = useState(getQuantumSecurityData());
  
  useEffect(() => {
    // 监听localStorage变化
    const handleStorageChange = () => {
      setData(getQuantumSecurityData());
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  
  return data;
}

// 默认导出，供非React组件使用
export const quantumSecurityData = getQuantumSecurityData();