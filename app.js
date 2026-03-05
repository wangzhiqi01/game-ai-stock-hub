// 应用主逻辑
(function() {
    'use strict';

    // DOM 元素
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const newsGrid = document.getElementById('newsGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const heroSection = document.getElementById('heroSection');

    // 状态
    let currentFilter = 'all';
    let displayedCount = 0;
    const ITEMS_PER_PAGE = 9;

    // 分类配置
    const categoryConfig = {
        game: { name: '游戏', icon: '🎮', color: 'blue' },
        ai: { name: 'AI', icon: '🤖', color: 'purple' },
        stock: { name: 'A股', icon: '📈', color: 'green' }
    };

    const subCategoryConfig = {
        'new-release': '新游上线',
        'industry': '大厂动态',
        'investment': '投融资',
        'policy': '政策变化',
        'llm': '大模型',
        'application': '应用落地',
        'hot-sector': '热点板块',
        'fund-flow': '资金流向',
        'limit-up': '涨停个股',
        'potential': '潜力股池'
    };

    // 初始化
    function init() {
        bindEvents();
        updateStats();
        renderNews();
    }

    // 绑定事件
    function bindEvents() {
        // 移动端导航切换
        navToggle?.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // 导航链接点击
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                
                // 更新活动状态
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // 关闭移动端菜单
                navMenu.classList.remove('active');
                
                // 处理导航
                handleNavigation(section);
            });
        });

        // 筛选按钮点击
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                // 更新活动状态
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // 应用筛选
                currentFilter = filter;
                displayedCount = 0;
                renderNews();
            });
        });

        // 加载更多
        loadMoreBtn?.addEventListener('click', () => {
            renderNews(true);
        });
    }

    // 处理导航
    function handleNavigation(section) {
        if (section === 'all') {
            // 首页 - 显示 Hero 和全部内容
            heroSection.style.display = 'block';
            currentFilter = 'all';
        } else {
            // 其他板块 - 隐藏 Hero，筛选对应内容
            heroSection.style.display = 'none';
            currentFilter = section;
            
            // 更新筛选按钮状态
            filterBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.filter === section);
            });
        }
        
        displayedCount = 0;
        renderNews();
        
        // 滚动到内容区
        document.querySelector('.filter-section').scrollIntoView({ behavior: 'smooth' });
    }

    // 更新统计数据
    function updateStats() {
        const totalNews = allNewsData.length;
        const gameNews = gameNewsData.length;
        const aiNews = aiNewsData.length;
        const stockNews = stockNewsData.length;

        animateNumber('totalNews', totalNews);
        animateNumber('gameNews', gameNews);
        animateNumber('aiNews', aiNews);
        animateNumber('stockNews', stockNews);
    }

    // 数字动画
    function animateNumber(elementId, targetValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let currentValue = 0;
        const increment = targetValue / 30;
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(timer);
            }
            element.textContent = Math.floor(currentValue);
        }, 30);
    }

    // 渲染资讯卡片
    function renderNews(append = false) {
        // 获取筛选后的数据
        let filteredData = currentFilter === 'all' 
            ? allNewsData 
            : allNewsData.filter(item => item.category === currentFilter);

        // 计算要显示的数据
        const startIndex = append ? displayedCount : 0;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const dataToShow = filteredData.slice(startIndex, endIndex);

        // 清空或追加
        if (!append) {
            newsGrid.innerHTML = '';
        }

        // 生成卡片 HTML
        dataToShow.forEach((item, index) => {
            const card = createCard(item, startIndex + index);
            newsGrid.appendChild(card);
        });

        // 更新显示计数
        displayedCount = endIndex;

        // 控制加载更多按钮
        loadMoreBtn.style.display = displayedCount >= filteredData.length ? 'none' : 'block';

        // 如果没有数据
        if (filteredData.length === 0) {
            newsGrid.innerHTML = `
                <div class="empty-state">
                    <p>暂无相关资讯</p>
                </div>
            `;
        }
    }

    // 创建卡片元素
    function createCard(item, index) {
        const card = document.createElement('article');
        card.className = 'news-card';
        card.style.animationDelay = `${(index % ITEMS_PER_PAGE) * 0.05}s`;
        
        const category = categoryConfig[item.category];
        const subCategory = subCategoryConfig[item.subCategory] || item.subCategory;
        
        card.innerHTML = `
            <div class="card-header">
                <span class="card-category ${item.category}">
                    ${category.icon} ${subCategory}
                </span>
                <span class="card-date">${formatDate(item.date)}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title">${escapeHtml(item.title)}</h3>
                <p class="card-summary">${escapeHtml(item.summary)}</p>
            </div>
            <div class="card-footer">
                <div class="card-tags">
                    ${item.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
                </div>
                <div class="card-metrics">
                    ${item.metrics.map(metric => `
                        <div class="metric">
                            <span class="metric-label">${escapeHtml(metric.label)}:</span>
                            <span class="metric-value ${metric.type}">${escapeHtml(metric.value)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // 点击卡片事件
        card.addEventListener('click', () => {
            openDetail(item);
        });

        return card;
    }

    // 格式化日期
    function formatDate(dateStr) {
        const date = new Date(dateStr);
        const today = new Date();
        const diffTime = today - date;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return '今天';
        if (diffDays === 1) return '昨天';
        if (diffDays < 7) return `${diffDays}天前`;
        
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }

    // HTML 转义
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // 打开详情（预留功能）
    function openDetail(item) {
        console.log('打开详情:', item);
        // 这里可以扩展为打开模态框或跳转详情页
        // 预留接口：window.location.href = `/detail.html?id=${item.id}`;
    }

    // 启动应用
    document.addEventListener('DOMContentLoaded', init);

})();
