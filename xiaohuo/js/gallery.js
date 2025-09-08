// 侯恩煜个人网页 - 相册功能

// 相册数据
const galleryData = [
    {
        id: 1,
        title: "校园生活",
        description: "在校园里的美好时光",
        image: "https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=校园生活",
        category: "校园",
        date: "2024-12-01"
    },
    {
        id: 2,
        title: "编程学习",
        description: "深夜敲代码的日常",
        image: "https://via.placeholder.com/400x300/7ED321/FFFFFF?text=编程学习",
        category: "学习",
        date: "2024-11-28"
    },
    {
        id: 3,
        title: "篮球运动",
        description: "和朋友们一起打篮球",
        image: "https://via.placeholder.com/400x300/FF6B6B/FFFFFF?text=篮球运动",
        category: "运动",
        date: "2024-11-25"
    },
    {
        id: 4,
        title: "音乐时光",
        description: "享受音乐的美好时刻",
        image: "https://via.placeholder.com/400x300/4ECDC4/FFFFFF?text=音乐时光",
        category: "兴趣",
        date: "2024-11-20"
    },
    {
        id: 5,
        title: "读书时光",
        description: "在图书馆安静学习的时光",
        image: "https://via.placeholder.com/400x300/45B7D1/FFFFFF?text=读书时光",
        category: "学习",
        date: "2024-11-15"
    },
    {
        id: 6,
        title: "摄影作品",
        description: "用镜头记录美好瞬间",
        image: "https://via.placeholder.com/400x300/96CEB4/FFFFFF?text=摄影作品",
        category: "兴趣",
        date: "2024-11-10"
    }
];

// 初始化相册
function initGallery() {
    const galleryContainer = document.querySelector('.gallery-container');
    
    if (!galleryContainer) {
        console.warn('相册容器未找到');
        return;
    }
    
    // 创建相册网格
    createGalleryGrid(galleryContainer);
    
    // 初始化筛选功能
    initGalleryFilter();
    
    // 初始化图片点击放大功能
    initImageModal();
}

// 创建相册网格
function createGalleryGrid(container) {
    container.innerHTML = '';
    
    galleryData.forEach((item, index) => {
        const galleryItem = createGalleryItem(item, index);
        container.appendChild(galleryItem);
    });
}

// 创建相册项目
function createGalleryItem(item, index) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.style.animationDelay = `${index * 0.1}s`;
    galleryItem.setAttribute('data-category', item.category);
    
    galleryItem.innerHTML = `
        <div class="gallery-image">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <span class="gallery-date">${item.date}</span>
            </div>
        </div>
    `;
    
    // 添加点击事件
    galleryItem.addEventListener('click', () => {
        openImageModal(item);
    });
    
    return galleryItem;
}

// 初始化相册筛选
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.gallery-filter button');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');
            
            // 更新按钮状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // 筛选项目
            galleryItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    item.classList.add('animate-fadeInUp');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// 初始化图片模态框
function initImageModal() {
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <img class="modal-image" src="" alt="">
            <div class="modal-info">
                <h3 class="modal-title"></h3>
                <p class="modal-description"></p>
                <span class="modal-date"></span>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 关闭模态框
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeImageModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeImageModal();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeImageModal();
        }
    });
}

// 打开图片模态框
function openImageModal(item) {
    const modal = document.querySelector('.image-modal');
    const modalImage = modal.querySelector('.modal-image');
    const modalTitle = modal.querySelector('.modal-title');
    const modalDescription = modal.querySelector('.modal-description');
    const modalDate = modal.querySelector('.modal-date');
    
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    modalDate.textContent = item.date;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// 关闭图片模态框
function closeImageModal() {
    const modal = document.querySelector('.image-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// 添加新的相册项目
function addGalleryItem(item) {
    galleryData.push(item);
    const galleryContainer = document.querySelector('.gallery-container');
    if (galleryContainer) {
        createGalleryGrid(galleryContainer);
    }
}

// 页面加载完成后初始化相册
document.addEventListener('DOMContentLoaded', function() {
    initGallery();
});

// 导出函数
window.Gallery = {
    initGallery,
    addGalleryItem,
    galleryData
};
