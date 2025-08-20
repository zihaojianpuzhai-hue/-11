export interface Announcement {
  id: number;
  title: string;
  date: string;
  content: string;
  isImportant: boolean;
}

import { addDays, format, parseISO, startOfDay } from 'date-fns';

// 生成指定日期范围内的随机日期
const generateRandomDate = (startDate: string, endDate: string, isImportant: boolean = false): string => {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  
  // 重要公告更可能接近当前日期
  const randomDay = isImportant && Math.random() < 0.7 && diffDays > 30 
    ? Math.floor(Math.random() * 30) 
    : Math.floor(Math.random() * diffDays);
  
  return format(startOfDay(addDays(start, randomDay)), 'yyyy-MM-dd');
};

// 日期范围: 2025年6月8日至2025年8月10日
const [START_DATE, END_DATE] = ['2025-06-08', '2025-08-10'];

// 公告内容模板生成器
const createAnnouncement = (id: number, title: string, content: string, isImportant: boolean = false): Announcement => ({
  id,
  title,
  date: generateRandomDate(START_DATE, END_DATE, isImportant),
  content,
  isImportant
});

// 公告内容
export const announcements: Announcement[] = [
  createAnnouncement(1, "XLEX主网正式启动", 
    "XLEX量子安全区块链主网今日正式上线，采用创新的量子抗性算法和高性能共识机制。该网络融合了256位椭圆曲线加密与格基密码学技术，能有效抵御当前及未来量子计算威胁。主网初始区块由全球100个验证节点共同签名生成，确保网络去中心化特性。", true),
  
  createAnnouncement(2, "XLEX与微软达成战略合作", 
    "XLEX与微软建立战略合作伙伴关系，共同开发企业级量子安全解决方案。根据协议，微软Azure云平台将集成XLEX量子加密技术，为全球企业客户提供数据安全防护服务。此次合作涉及金额达5000万美元，预计将为金融、医疗和政府机构提供前所未有的数据安全保障。", true),
  
  createAnnouncement(3, "XLEX钱包App v1.0发布", 
    "XLEX官方钱包应用正式发布，支持iOS和Android平台。该钱包采用军工级安全架构，集成量子随机数生成器和生物识别技术，确保私钥安全存储。应用内置去中心化交易所功能，支持XLEX与主流加密货币的实时兑换。", false),
  
  createAnnouncement(4, "XLEX智能合约平台测试网开放", 
    "XLEX智能合约平台测试网已正式开放，开发者可体验量子安全智能合约功能。该平台支持Solidity和Vyper编程语言，并提供专用编译器将智能合约转换为量子安全版本。测试网包含完整的开发工具链，包括调试器、测试框架和性能分析工具。", false),
  
  createAnnouncement(5, "XLEX基金会成立，注资1亿美元支持生态发展", 
    "XLEX生态发展基金会正式成立，初始资金1亿美元，总部位于新加坡。基金会由独立理事会管理，成员包括区块链技术专家、金融监管专家和法律顾问。资金将用于三方面：开发者 grants计划(40%)、学术研究(30%)和生态系统扩展(30%)。", true),
  
  createAnnouncement(6, "XLEX区块链浏览器上线", 
    "XLEX官方区块链浏览器已正式上线，为用户提供全面的区块链数据查询服务。浏览器界面采用直观的可视化设计，支持交易记录、区块信息、智能合约状态和网络统计数据的实时查询。特色功能包括交易流程图、地址资产分析和智能合约交互可视化。", false),
  
  createAnnouncement(7, "XLEX完成首轮融资，估值达10亿美元", 
    "XLEX项目完成由红杉资本领投的首轮融资，融资金额2亿美元，公司估值达到10亿美元。本轮融资参与者还包括Andreessen Horowitz、Polychain Capital和Coinbase Ventures等知名投资机构。资金将主要用于技术研发(45%)、市场拓展(30%)和团队扩张(25%)。", true),
  
  createAnnouncement(8, "XLEX测试网激励计划启动", 
    "XLEX测试网激励计划正式启动，总奖励池1000万XLEX代币。该计划分为三个参与维度：安全漏洞发现(40%)、DApp开发竞赛(35%)和网络验证节点运营(25%)。安全研究者可通过提交漏洞报告获得最高10万美元奖励，严重级别漏洞奖励无上限。", false),
  
  createAnnouncement(9, "XLEX主网首次硬分叉升级公告", 
    "XLEX主网将于区块高度1,200,000进行首次硬分叉升级，预计时间为北京时间2025年7月15日14:00-16:00。此次升级将引入三项关键改进：1)优化共识算法，提升TPS至5000；2)增强智能合约安全审计模块；3)实现跨链资产转移协议。", true),
  
  createAnnouncement(10, "XLEX生态加速器项目公布首批入选团队", 
    "XLEX生态加速器从全球300多份申请中选出10支优秀团队，入选项目涵盖金融科技、供应链管理、医疗数据和数字身份等领域。每个团队将获得50万美元种子投资、6个月技术指导和资源对接服务。加速器计划包括每周专家辅导、行业资源对接和全球路演机会。", false),
  
  createAnnouncement(11, "XLEX与麻省理工学院联合成立量子安全实验室", 
    "XLEX与麻省理工学院(MIT)合作成立量子安全研究实验室，致力于区块链量子抗性技术的前沿研究。实验室位于MIT计算机科学与人工智能实验室(CSAIL)内，由MIT教授和XLEX首席科学家共同领导。初期研究重点包括后量子密码算法优化、量子随机数生成和抗量子攻击共识机制。", true),
  
  createAnnouncement(12, "XLEX主网TPS突破5000", 
    "随着网络节点数量增加，XLEX主网交易处理能力(TPS)已突破5000，达到5,283 TPS的新纪录。这一性能提升得益于网络节点数量增长至500个和近期实施的共识算法优化。根据第三方测试报告，XLEX网络在高负载下仍保持2.3秒的平均确认时间和99.99%的稳定性。", false),
  
  createAnnouncement(13, "XLEX上线币安交易所", 
    "XLEX代币已正式在全球最大加密货币交易所币安上线交易，开放XLEX/USDT和XLEX/BTC交易对。上市首日开盘价为0.5美元，开盘一小时内交易量突破1亿美元，最高涨至0.85美元，较发行价上涨70%。币安创始人赵长鹏表示，XLEX的量子安全技术代表了区块链行业的未来发展方向。", true),
  
  createAnnouncement(14, "XLEX智能合约审计报告发布", 
    "第三方安全公司CertiK完成的智能合约审计报告已公布，XLEX智能合约系统获得最高安全评级。审计涵盖了核心合约代码、共识机制和跨链协议，涉及超过15万行代码和200多个测试用例。报告显示，XLEX智能合约系统未发现重大安全漏洞，仅存在3个低风险优化建议，团队已完成修复。", false),
  
  createAnnouncement(15, "XLEX基金会发布生态发展路线图2025-2027", 
    "XLEX基金会公布未来三年发展规划，详细阐述生态系统建设蓝图。路线图分为三个阶段：基础建设阶段(2025Q3-Q4)、生态扩张阶段(2026)和全球普及阶段(2027)。基础建设阶段将完成主网v2.0升级，实现分片技术和跨链协议；生态扩张阶段将重点发展去中心化金融、供应链管理和数字身份应用。", true),
  
  createAnnouncement(16, "XLEX主网v1.1版本更新", 
    "XLEX主网v1.1版本更新将优化共识算法，提升网络吞吐量20%，同时增强智能合约执行效率。此次更新引入了新的交易打包机制，可动态调整区块大小以适应网络负载。安全方面，添加了高级异常行为检测系统，能实时识别和阻止潜在攻击。", false),
  
  createAnnouncement(17, "XLEX与亚马逊云服务达成合作", 
    "XLEX与亚马逊云服务(AWS)达成战略合作，共同提供企业级区块链即服务(BaaS)解决方案。通过此次合作，AWS客户可直接在AWS管理控制台中部署和管理XLEX节点，无需复杂的基础设施配置。AWS将提供专用的XLEX区块链模板，支持一键部署开发、测试和生产环境。", true),
  
  createAnnouncement(18, "XLEX开发者社区突破10,000名注册开发者", 
    "XLEX开发者社区快速成长，注册开发者数量已突破10,000名，较三个月前增长150%。社区成员分布在全球120多个国家，以美国、中国、印度和欧洲国家为主。目前开发中的DApp项目超过200个，涵盖金融、游戏、供应链和数字身份等多个领域。", false),
  
  createAnnouncement(19, "XLEX去中心化交易所正式上线", 
    "基于XLEX区块链的去中心化交易所(XLEX DEX)正式启动，支持跨链交易和流动性挖矿。该交易所采用自动做市商(AMM)模式，初始上线20个交易对，包括主流加密货币和优质项目代币。XLEX DEX的核心优势在于量子安全交易签名和零知识证明隐私保护功能。", true),
  
  createAnnouncement(20, "XLEX主网节点数量突破1000个", 
    "XLEX区块链网络验证节点数量已达1000个，分布在全球50多个国家和地区。节点地理分布显示，北美占35%，欧洲28%，亚太地区27%，其他地区10%。节点运营商包括大型科技公司、金融机构、加密货币交易所和独立验证者。", false),
  
  createAnnouncement(21, "XLEX与联合国开发计划署合作推动区块链在可持续发展中的应用", 
    "XLEX与联合国开发计划署(UNDP)签署合作协议，共同开发基于区块链的可持续发展目标(SDG)追踪系统。该系统将利用XLEX的量子安全技术和透明账本特性，提升全球发展项目的资金使用效率和成果可追溯性。项目初始资金500万美元由XLEX基金会和UNDP共同出资。", true),
  
  createAnnouncement(22, "XLEX智能合约平台支持WebAssembly", 
    "XLEX智能合约平台现已全面支持WebAssembly(WASM)标准，开发者可使用C/C++、Rust、AssemblyScript等多种编程语言开发智能合约应用。这一更新大幅扩展了XLEX智能合约的开发可能性，使高性能计算应用和复杂算法得以在区块链上实现。", false),
  
  createAnnouncement(23, "XLEX主网v2.0版本预告", 
    "XLEX团队公布主网v2.0版本开发计划，将引入分片技术，预计TPS将提升至10万级别。这一重大升级将把区块链网络分为20个分片，每个分片可独立处理交易，同时保持整体安全性。v2.0还将实现完全的跨链互操作性，支持与比特币、以太坊等主流区块链的资产无缝转移。", true),
  
  createAnnouncement(24, "XLEX生态系统已包含50个去中心化应用", 
    "XLEX区块链生态系统持续扩张，现已部署超过50个去中心化应用(DApp)，涵盖金融、游戏、供应链和数字身份等多个领域。金融类应用占比最高，包括去中心化交易所、借贷平台、保险服务和预测市场等。企业应用方面，已有8家 Fortune 500公司在XLEX上部署了供应链追踪系统。", false),
  
  createAnnouncement(25, "XLEX完成第二次融资，金额4亿美元", 
    "XLEX完成由软银愿景基金领投的第二轮融资，融资金额4亿美元，投后估值达40亿美元。本轮融资参与者还包括新加坡主权基金GIC、淡马锡和高盛等知名投资机构。资金将主要用于三个方面：技术研发(40%)、市场拓展(35%)和生态系统建设(25%)。", true),
  
  createAnnouncement(26, "XLEX区块链实现与以太坊测试网跨链互通", 
    "XLEX开发团队宣布成功实现与以太坊测试网的跨链互通，用户可在两个网络之间无缝转移测试代币。这一突破是通过XLEX开发的量子安全跨链桥协议实现的，该协议采用哈希时间锁定合约(HTLC)和多方计算(MPC)技术确保资产安全转移。", false),
  
  createAnnouncement(27, "XLEX发布去中心化身份解决方案", 
    "XLEX正式发布基于W3C标准的去中心化身份(DID)系统，允许用户创建和管理自主控制的数字身份。该解决方案采用量子安全加密技术，确保身份凭证的安全性和隐私性。用户可通过XLEX DID平台生成不可篡改的身份凭证，包括学历、职业资格和个人信息等。", false),
  
  createAnnouncement(28, "XLEX主网年度数据报告发布", 
    "XLEX基金会发布主网上线一周年数据报告，展示网络运行状况和生态发展成果。报告显示，XLEX网络已处理超过1亿笔交易，区块高度达50万，平均区块大小1.2MB。网络稳定性保持99.9%，年停机时间仅为4.3小时。", false),
  
  createAnnouncement(29, "XLEX基金会宣布2亿美元开发者 grants计划", 
    "XLEX基金会宣布启动2亿美元开发者grants计划，支持早期阶段的区块链创新项目。该计划重点关注四个领域：去中心化金融(DeFi)基础设施、Web3应用开发工具、量子安全解决方案和绿色区块链技术。grants分为三个级别：种子、成长和战略 grants。", true),
  
  createAnnouncement(30, "XLEX主网v2.0版本延期发布公告", 
    "XLEX基金会宣布，原定于2025年9月发布的主网v2.0版本将延期至11月发布。延期原因是团队在最终测试阶段发现分片技术存在潜在性能瓶颈，需要额外时间优化。基金会表示，质量和安全性是首要考虑因素，不希望为了赶时间而牺牲用户体验。", true),
  
  createAnnouncement(31, "XLEX区块链与欧盟达成数据合规协议", 
    "XLEX基金会宣布与欧盟数据保护委员会达成合作，成为首个完全符合欧盟GDPR和数字市场法案的区块链平台。根据协议，XLEX将实施特殊的数据处理机制，允许用户控制个人数据访问权限，同时满足区块链的不可篡改性要求。", false),
  
  createAnnouncement(32, "XLEX主网v2.0版本最终测试完成", 
    "经过两个月的额外优化和测试，XLEX主网v2.0版本最终测试圆满完成，各项性能指标均达到或超过设计目标。测试结果显示，分片技术使TPS达到105,000，是当前版本的20倍；跨链交易处理时间缩短至30秒；智能合约执行效率提升300%。", true)
];

// 公告管理工具
export const announcementManager = {
  // 添加公告
  addAnnouncement: (newAnnouncement: Omit<Announcement, 'id'>) => {
    const maxId = Math.max(...announcements.map(a => a.id));
    const announcementWithId = { ...newAnnouncement, id: maxId + 1 };
    announcements.push(announcementWithId);
    return announcementWithId;
  },
  
  // 更新公告
  updateAnnouncement: (id: number, updatedData: Partial<Announcement>) => {
    const index = announcements.findIndex(a => a.id === id);
    if (index !== -1) {
      announcements[index] = { ...announcements[index], ...updatedData };
      return announcements[index];
    }
    return null;
  },
  
  // 删除公告
  deleteAnnouncement: (id: number) => {
    const initialLength = announcements.length;
    const newAnnouncements = announcements.filter(a => a.id !== id);
    announcements.length = 0;
    announcements.push(...newAnnouncements);
    return initialLength > announcements.length;
  },
  
  // 获取公告列表（带分页）
  getAnnouncements: (page = 1, limit = 10) => {
    const sorted = [...announcements].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    const startIndex = (page - 1) * limit;
    return {
      announcements: sorted.slice(startIndex, startIndex + limit),
      total: sorted.length,
      totalPages: Math.ceil(sorted.length / limit),
      currentPage: page
    };
  }
};