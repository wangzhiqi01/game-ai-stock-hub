// 示例数据 - 游戏行业资讯
const gameNewsData = [
    {
        id: 'game-001',
        category: 'game',
        subCategory: 'new-release',
        title: '《黑神话：悟空》全球销量突破2000万份',
        summary: '国产3A大作《黑神话：悟空》发售三个月以来，全球销量突破2000万份，创造国产游戏新纪录。游戏在Steam平台好评率保持在96%以上，成为2024年最受关注的国产游戏作品。',
        date: '2024-12-15',
        tags: ['新游上线', '国产游戏', '3A大作'],
        metrics: [
            { label: '销量', value: '2000万+', type: 'neutral' },
            { label: '好评率', value: '96%', type: 'up' }
        ],
        source: 'GameIndustry'
    },
    {
        id: 'game-002',
        category: 'game',
        subCategory: 'industry',
        title: '腾讯游戏Q3财报：海外收入同比增长15%',
        summary: '腾讯发布2024年第三季度财报，游戏业务总收入同比增长8%，其中国际市场游戏收入达到145亿元，同比增长15%，《PUBG Mobile》和《胜利女神：NIKKE》表现亮眼。',
        date: '2024-12-14',
        tags: ['大厂动态', '财报', '腾讯'],
        metrics: [
            { label: '海外收入', value: '+15%', type: 'up' },
            { label: '总收入', value: '+8%', type: 'up' }
        ],
        source: 'Tencent'
    },
    {
        id: 'game-003',
        category: 'game',
        subCategory: 'investment',
        title: '米哈游投资AI公司，布局游戏AI技术',
        summary: '米哈游宣布战略投资多家AI技术公司，重点布局游戏AI NPC、智能对话系统和程序化内容生成技术，预计将在《原神》《崩坏》系列中率先应用。',
        date: '2024-12-13',
        tags: ['投融资', 'AI技术', '米哈游'],
        metrics: [
            { label: '投资规模', value: '数亿元', type: 'neutral' },
            { label: '涉及公司', value: '5家', type: 'neutral' }
        ],
        source: '36氪'
    },
    {
        id: 'game-004',
        category: 'game',
        subCategory: 'policy',
        title: '游戏版号发放常态化，12月发放128款',
        summary: '国家新闻出版署发布12月国产网络游戏审批信息，共128款游戏获批版号。2024年全年累计发放游戏版号超过1400款，版号发放进入常态化阶段。',
        date: '2024-12-12',
        tags: ['政策变化', '版号', '监管'],
        metrics: [
            { label: '本月版号', value: '128款', type: 'neutral' },
            { label: '年度累计', value: '1400+', type: 'up' }
        ],
        source: '国家新闻出版署'
    },
    {
        id: 'game-005',
        category: 'game',
        subCategory: 'new-release',
        title: '网易《无限大》开启首测，开放世界新尝试',
        summary: '网易旗下都市开放世界游戏《无限大》开启首次技术测试，游戏采用虚幻5引擎开发，主打都市探索和超级英雄题材，被业界视为网易在开放世界赛道的重要布局。',
        date: '2024-12-11',
        tags: ['新游上线', '网易', '开放世界'],
        metrics: [
            { label: '测试资格', value: '限量', type: 'neutral' },
            { label: '期待值', value: '9.2', type: 'up' }
        ],
        source: '网易游戏'
    },
    {
        id: 'game-006',
        category: 'game',
        subCategory: 'industry',
        title: '字节跳动游戏业务重组，聚焦休闲游戏',
        summary: '字节跳动宣布游戏业务战略调整，将聚焦休闲游戏和超休闲游戏领域，部分重度游戏项目将进行调整。公司表示将继续投入游戏AI和云游戏技术研发。',
        date: '2024-12-10',
        tags: ['大厂动态', '字节跳动', '战略调整'],
        metrics: [
            { label: '调整规模', value: '30%', type: 'down' },
            { label: '保留团队', value: '70%', type: 'neutral' }
        ],
        source: '晚点LatePost'
    }
];

// 示例数据 - AI行业资讯
const aiNewsData = [
    {
        id: 'ai-001',
        category: 'ai',
        subCategory: 'llm',
        title: 'OpenAI发布GPT-5预览版，多模态能力大幅提升',
        summary: 'OpenAI在开发者大会上发布GPT-5预览版本，新模型在图像理解、视频生成和代码能力方面有显著提升。支持最长200万token上下文，API调用成本降低40%。',
        date: '2024-12-15',
        tags: ['大模型', 'OpenAI', 'GPT-5'],
        metrics: [
            { label: '上下文', value: '200万token', type: 'neutral' },
            { label: '成本降低', value: '-40%', type: 'up' }
        ],
        source: 'OpenAI'
    },
    {
        id: 'ai-002',
        category: 'ai',
        subCategory: 'application',
        title: '百度文心一言日活突破1亿，企业客户超10万',
        summary: '百度宣布文心一言大模型日活跃用户突破1亿大关，企业级客户超过10万家。在办公、教育、客服等场景落地应用，API日均调用量超过20亿次。',
        date: '2024-12-14',
        tags: ['应用落地', '百度', '文心一言'],
        metrics: [
            { label: '日活用户', value: '1亿+', type: 'up' },
            { label: '企业客户', value: '10万+', type: 'up' }
        ],
        source: '百度'
    },
    {
        id: 'ai-003',
        category: 'ai',
        subCategory: 'investment',
        title: 'AI芯片初创公司获10亿美元融资，估值超50亿',
        summary: '国内AI芯片初创公司「智源芯」完成10亿美元C轮融资，估值超过50亿美元。本轮融资由多家知名投资机构领投，资金将用于新一代AI训练芯片研发。',
        date: '2024-12-13',
        tags: ['投融资', 'AI芯片', '独角兽'],
        metrics: [
            { label: '融资额', value: '$10亿', type: 'up' },
            { label: '估值', value: '$50亿', type: 'up' }
        ],
        source: 'IT桔子'
    },
    {
        id: 'ai-004',
        category: 'ai',
        subCategory: 'llm',
        title: '阿里通义千问2.5发布，中文理解能力领先',
        summary: '阿里云发布通义千问2.5版本，在中文理解、数学推理和代码生成等评测中表现优异。模型开源，支持商业使用，社区下载量已超过3000万次。',
        date: '2024-12-12',
        tags: ['大模型', '阿里云', '开源'],
        metrics: [
            { label: '下载量', value: '3000万+', type: 'up' },
            { label: '中文评测', value: 'SOTA', type: 'up' }
        ],
        source: '阿里云'
    },
    {
        id: 'ai-005',
        category: 'ai',
        subCategory: 'application',
        title: 'AI视频生成工具Sora正式开放，订阅制收费',
        summary: 'OpenAI正式向公众开放AI视频生成工具Sora，采用订阅制收费模式。用户可生成最长60秒的高清视频，支持多种风格和镜头语言，引发影视行业关注。',
        date: '2024-12-11',
        tags: ['应用落地', '视频生成', 'Sora'],
        metrics: [
            { label: '视频长度', value: '60秒', type: 'neutral' },
            { label: '订阅价格', value: '$20/月', type: 'neutral' }
        ],
        source: 'OpenAI'
    },
    {
        id: 'ai-006',
        category: 'ai',
        subCategory: 'llm',
        title: '谷歌Gemini 2.0发布，原生多模态架构',
        summary: '谷歌发布Gemini 2.0大模型，采用原生多模态架构，可同时处理文本、图像、音频和视频输入。在多项基准测试中超越GPT-4，API已面向开发者开放。',
        date: '2024-12-10',
        tags: ['大模型', '谷歌', 'Gemini'],
        metrics: [
            { label: '性能提升', value: '+35%', type: 'up' },
            { label: '延迟降低', value: '-50%', type: 'up' }
        ],
        source: 'Google'
    }
];

// 示例数据 - A股资讯
const stockNewsData = [
    {
        id: 'stock-001',
        category: 'stock',
        subCategory: 'hot-sector',
        title: 'AI算力板块持续走强，多只个股涨停',
        summary: '受AI大模型需求爆发影响，A股AI算力板块今日大幅走强。中科曙光、浪潮信息、寒武纪等多只个股涨停，板块资金净流入超50亿元。',
        date: '2024-12-15',
        tags: ['热点板块', 'AI算力', '涨停'],
        metrics: [
            { label: '板块涨幅', value: '+5.8%', type: 'up' },
            { label: '资金流入', value: '50亿+', type: 'up' }
        ],
        source: '东方财富'
    },
    {
        id: 'stock-002',
        category: 'stock',
        subCategory: 'fund-flow',
        title: '北向资金净流入超百亿，重点加仓科技股',
        summary: '今日北向资金净流入128亿元，连续5个交易日净流入。资金主要流向科技板块，其中半导体、人工智能、新能源个股获重点加仓。',
        date: '2024-12-15',
        tags: ['资金流向', '北向资金', '科技股'],
        metrics: [
            { label: '净流入', value: '+128亿', type: 'up' },
            { label: '连续流入', value: '5天', type: 'up' }
        ],
        source: 'Wind'
    },
    {
        id: 'stock-003',
        category: 'stock',
        subCategory: 'limit-up',
        title: '今日涨停个股：中芯国际、比亚迪、宁德时代',
        summary: '今日A股共有45只个股涨停，其中中芯国际受芯片利好政策影响涨停，比亚迪发布新款车型后涨停，宁德时代获大额订单涨停。',
        date: '2024-12-15',
        tags: ['涨停个股', '芯片', '新能源'],
        metrics: [
            { label: '涨停数', value: '45只', type: 'up' },
            { label: '封单金额', value: '120亿', type: 'up' }
        ],
        source: '同花顺'
    },
    {
        id: 'stock-004',
        category: 'stock',
        subCategory: 'potential',
        title: '潜力股池：游戏ETF、AI ETF、半导体ETF',
        summary: '综合机构研报和市场表现，本周潜力股池推荐关注游戏ETF（受益于版号常态化）、AI ETF（大模型应用落地）、半导体ETF（国产替代加速）。',
        date: '2024-12-14',
        tags: ['潜力股池', 'ETF', '机构推荐'],
        metrics: [
            { label: '游戏ETF', value: '+3.2%', type: 'up' },
            { label: 'AI ETF', value: '+5.1%', type: 'up' }
        ],
        source: '券商研报'
    },
    {
        id: 'stock-005',
        category: 'stock',
        subCategory: 'hot-sector',
        title: '游戏板块集体反弹，三七互娱、完美世界领涨',
        summary: '游戏板块今日集体反弹，三七互娱、完美世界、吉比特等头部公司股价大幅上涨。版号发放常态化及出海业务增长是主要催化剂。',
        date: '2024-12-14',
        tags: ['热点板块', '游戏', '反弹'],
        metrics: [
            { label: '板块涨幅', value: '+4.5%', type: 'up' },
            { label: '成交额', value: '180亿', type: 'up' }
        ],
        source: '新浪财经'
    },
    {
        id: 'stock-006',
        category: 'stock',
        subCategory: 'fund-flow',
        title: '主力资金流向：半导体、AI、机器人概念',
        summary: '今日主力资金主要流向半导体、人工智能、机器人概念板块。其中半导体板块净流入35亿元，AI板块净流入28亿元，机器人概念净流入22亿元。',
        date: '2024-12-13',
        tags: ['资金流向', '主力资金', '概念板块'],
        metrics: [
            { label: '半导体', value: '+35亿', type: 'up' },
            { label: 'AI', value: '+28亿', type: 'up' }
        ],
        source: '东方财富'
    }
];

// 合并所有数据
const allNewsData = [...gameNewsData, ...aiNewsData, ...stockNewsData];

// 按日期排序（最新的在前）
allNewsData.sort((a, b) => new Date(b.date) - new Date(a.date));

// 导出数据（用于后续接入API）
const newsDataAPI = {
    getAll: () => allNewsData,
    getByCategory: (category) => allNewsData.filter(item => item.category === category),
    getById: (id) => allNewsData.find(item => item.id === id),
    getLatest: (count = 10) => allNewsData.slice(0, count),
    
    // 预留接口：从远程API获取数据
    fetchFromAPI: async (url) => {
        try {
            const response = await fetch(url);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Failed to fetch data from API:', error);
            return null;
        }
    },
    
    // 预留接口：WebSocket实时数据
    connectWebSocket: (url, onMessage) => {
        const ws = new WebSocket(url);
        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            onMessage(data);
        };
        return ws;
    }
};
