// 侯恩煜个人网页 - 时间轴功能

// 技能学习时间轴数据
const timelineData = [
    {
        year: "2022",
        title: "开始编程学习",
        description: "开始接触C语言编程，学习基础语法和逻辑思维",
        skills: ["C语言", "基础算法"],
        icon: "💻"
    },
    {
        year: "2023",
        title: "前端技术入门",
        description: "学习HTML、CSS、JavaScript，开始制作简单的网页",
        skills: ["HTML", "CSS", "JavaScript"],
        icon: "🌐"
    },
    {
        year: "2024",
        title: "深入学习",
        description: "学习Python、React框架，开始接触IoT和嵌入式开发",
        skills: ["Python", "React", "IoT", "嵌入式开发"],
        icon: "🚀"
    }
];

// 初始化时间轴
function initTimeline() {
    const timelineContainer = document.querySelector('.timeline-container');
    
    if (!timelineContainer) {
        console.warn('时间轴容器未找到');
        return;
    }
    
    // 清空容器
    timelineContainer.innerHTML = '';
    
    // 创建时间轴项目
    timelineData.forEach((item, index) => {
        const timelineItem = createTimelineItem(item, index);
        timelineContainer.appendChild(timelineItem);
    });
    
    // 添加动画效果
    animateTimeline();
}

// 创建时间轴项目
function createTimelineItem(item, index) {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.style.animationDelay = `${index * 0.2}s`;
    
    timelineItem.innerHTML = `
        <div class="timeline-marker">
            <div class="timeline-icon">${item.icon}</div>
        </div>
        <div class="timeline-content">
            <div class="timeline-year">${item.year}</div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-description">${item.description}</p>
            <div class="timeline-skills">
                ${item.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
    `;
    
    return timelineItem;
}

// 时间轴动画
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, {
        threshold: 0.3
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// 添加新的时间轴项目
function addTimelineItem(item) {
    timelineData.push(item);
    initTimeline();
}

// 页面加载完成后初始化时间轴
document.addEventListener('DOMContentLoaded', function() {
    initTimeline();
});

// 导出函数
window.Timeline = {
    initTimeline,
    addTimelineItem,
    timelineData
};
