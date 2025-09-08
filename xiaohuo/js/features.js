// 侯恩煜个人网页 - 特色功能模块

// 留言板数据
let messages = [
    {
        id: 1,
        name: "访客1",
        message: "网站设计很棒！",
        date: "2024-12-19",
        time: "14:30"
    },
    {
        id: 2,
        name: "同学",
        message: "加油！继续努力！",
        date: "2024-12-18",
        time: "16:45"
    }
];

// 随机语录数据
const quotes = [
    "代码改变世界，梦想成就未来。",
    "学习如逆水行舟，不进则退。",
    "每一次努力都是对未来的投资。",
    "技术改变生活，创新引领未来。",
    "坚持就是胜利，努力就有收获。",
    "编程是一门艺术，也是一门科学。",
    "知识就是力量，学习永不止步。",
    "梦想照进现实，努力成就辉煌。"
];

// 音乐播放器数据
const musicPlaylist = [
    {
        title: "励志歌曲1",
        artist: "歌手1",
        src: "assets/music/song1.mp3",
        cover: "assets/images/music1.jpg"
    },
    {
        title: "励志歌曲2", 
        artist: "歌手2",
        src: "assets/music/song2.mp3",
        cover: "assets/images/music2.jpg"
    }
];

// 初始化特色功能
function initFeatures() {
    initMessageBoard();
    initQuoteDisplay();
    initMusicPlayer();
    initLanguageSwitch();
}

// 初始化留言板
function initMessageBoard() {
    const messageBoardBtn = document.querySelector('.feature-card:nth-child(1) .btn');
    if (messageBoardBtn) {
        messageBoardBtn.addEventListener('click', showMessageBoard);
    }
}

// 显示留言板
function showMessageBoard() {
    // 创建留言板模态框
    const modal = document.createElement('div');
    modal.className = 'message-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>留言板</h3>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="message-form">
                    <h4>留下您的留言</h4>
                    <input type="text" id="visitorName" placeholder="您的姓名" required>
                    <textarea id="visitorMessage" placeholder="您的留言内容" required></textarea>
                    <button class="btn" onclick="submitMessage()">提交留言</button>
                </div>
                <div class="messages-list">
                    <h4>留言列表</h4>
                    <div class="messages-container">
                        ${renderMessages()}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // 关闭模态框
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closeModal(modal));
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
}

// 渲染留言列表
function renderMessages() {
    return messages.map(msg => `
        <div class="message-item">
            <div class="message-header">
                <strong>${msg.name}</strong>
                <span class="message-time">${msg.date} ${msg.time}</span>
            </div>
            <div class="message-content">${msg.message}</div>
        </div>
    `).join('');
}

// 提交留言
function submitMessage() {
    const name = document.getElementById('visitorName').value.trim();
    const message = document.getElementById('visitorMessage').value.trim();
    
    if (!name || !message) {
        alert('请填写完整信息');
        return;
    }
    
    const newMessage = {
        id: messages.length + 1,
        name: name,
        message: message,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().split(' ')[0].substring(0, 5)
    };
    
    messages.unshift(newMessage);
    
    // 更新留言列表
    const messagesContainer = document.querySelector('.messages-container');
    if (messagesContainer) {
        messagesContainer.innerHTML = renderMessages();
    }
    
    // 清空表单
    document.getElementById('visitorName').value = '';
    document.getElementById('visitorMessage').value = '';
    
    alert('留言提交成功！');
}

// 初始化随机语录
function initQuoteDisplay() {
    const quoteBtn = document.querySelector('.feature-card:nth-child(3) .btn');
    if (quoteBtn) {
        quoteBtn.addEventListener('click', showQuoteModal);
    }
    
    // 在页面加载时显示今日语录
    displayTodayQuote();
}

// 显示今日语录
function displayTodayQuote() {
    const today = new Date().getDate();
    const quoteIndex = today % quotes.length;
    const todayQuote = quotes[quoteIndex];
    
    // 在页面顶部显示今日语录
    const quoteBanner = document.createElement('div');
    quoteBanner.className = 'quote-banner';
    quoteBanner.innerHTML = `
        <div class="quote-content">
            <i class="fas fa-quote-left"></i>
            <span class="quote-text">${todayQuote}</span>
            <i class="fas fa-quote-right"></i>
        </div>
    `;
    
    document.body.insertBefore(quoteBanner, document.body.firstChild);
}

// 显示语录模态框
function showQuoteModal() {
    const modal = document.createElement('div');
    modal.className = 'quote-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>励志语录</h3>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="quote-display">
                    <i class="fas fa-quote-left quote-icon"></i>
                    <p class="quote-text" id="currentQuote">${quotes[0]}</p>
                    <i class="fas fa-quote-right quote-icon"></i>
                </div>
                <button class="btn" onclick="getRandomQuote()">获取随机语录</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // 关闭模态框
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closeModal(modal));
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
}

// 获取随机语录
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quoteText = document.getElementById('currentQuote');
    if (quoteText) {
        quoteText.textContent = quotes[randomIndex];
    }
}

// 初始化音乐播放器
function initMusicPlayer() {
    const musicBtn = document.querySelector('.feature-card:nth-child(2) .btn');
    if (musicBtn) {
        musicBtn.addEventListener('click', showMusicPlayer);
    }
}

// 显示音乐播放器
function showMusicPlayer() {
    const modal = document.createElement('div');
    modal.className = 'music-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>我的音乐</h3>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="music-player">
                    <div class="music-info">
                        <div class="music-cover">
                            <i class="fas fa-music"></i>
                        </div>
                        <div class="music-details">
                            <h4 id="currentTitle">选择一首歌曲</h4>
                            <p id="currentArtist">点击播放列表中的歌曲</p>
                        </div>
                    </div>
                    <audio id="audioPlayer" controls>
                        您的浏览器不支持音频播放
                    </audio>
                    <div class="playlist">
                        <h4>播放列表</h4>
                        <ul class="song-list">
                            ${musicPlaylist.map((song, index) => `
                                <li class="song-item" onclick="playSong(${index})">
                                    <span class="song-title">${song.title}</span>
                                    <span class="song-artist">${song.artist}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // 关闭模态框
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closeModal(modal));
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
}

// 播放歌曲
function playSong(index) {
    const song = musicPlaylist[index];
    const audioPlayer = document.getElementById('audioPlayer');
    const currentTitle = document.getElementById('currentTitle');
    const currentArtist = document.getElementById('currentArtist');
    
    if (audioPlayer && currentTitle && currentArtist) {
        audioPlayer.src = song.src;
        currentTitle.textContent = song.title;
        currentArtist.textContent = song.artist;
        audioPlayer.play();
    }
}

// 初始化多语言切换
function initLanguageSwitch() {
    const langBtn = document.querySelector('.feature-card:nth-child(4) .btn');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }
}

// 切换语言
function toggleLanguage() {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === 'zh-CN' ? 'en' : 'zh-CN';
    
    // 这里可以实现真正的多语言切换
    // 目前只是简单的提示
    alert(`语言切换功能：当前语言 ${currentLang}，切换到 ${newLang}`);
    
    // 可以在这里添加实际的语言切换逻辑
    // 比如更新页面文本内容
}

// 关闭模态框
function closeModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
        modal.remove();
    }, 300);
}

// 页面加载完成后初始化特色功能
document.addEventListener('DOMContentLoaded', function() {
    initFeatures();
});

// 导出函数
window.Features = {
    initFeatures,
    submitMessage,
    getRandomQuote,
    playSong,
    toggleLanguage
};
