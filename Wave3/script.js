
// 作品数据
const works = {
    1: {
        title: "心流鱼群",
        videos: [
            {src: "asset/videos/main1.mp4", desc: "主展示视频"},
        ],
        images: [
            {src: "/asset/img/1.1.png", desc: "以柔美梦幻的都市背景作为基础光环境"},
            {src: "/asset/videos/10.mp4", desc: "测试鱼群感知手势的变化和运动"},
            {src: "/asset/videos/11.mp4", desc: "TD+UE联动，制作的Nanopore情绪系统，通过面部表情和心率。感知来访者的情绪状态、"},
            {src: "/asset/videos/12.mp4", desc: "将接入的手势可视化以便于直观呈现"}
        ],
        description: "黄昏大鱼漂浮于城市之上，万物有灵，它亦能感知你的心境，陪伴你左右。心流鱼群作品是一个融合数字艺术与交互设计的创新项目，通过感知基本功能开启来引导用户体验完整的交互流程。创作过程中，我采用了渐变色作为情绪表现的视觉基调，并制作了“情绪-灯光”生成系统来反映用户此刻的情绪，为用户提供直观的互动体验。",
       
    },
    2: {
        title: "Interactive flow",
        videos: [
            {src: "asset/videos/main2.mp4", desc: "主展示视频"},
        ],
        images: [
            {src: "/asset/videos/2.mp4", desc: "手部追踪动作开发"},
            {src: "/asset/videos/1.mp4", desc: "OSC手部坐标捕捉"},
            {src: "/asset/videos/3.mp4", desc: "dynamic 材质开发"},
            {src: "/asset/videos/4.mp4", desc: "项目简化与打包"}
        ],
        description: "以制作好玩的交互墙为初衷，挥手一滑，整齐的几何体平衡能破坏，又能自动回到平衡，挥手做出不同的颜色效果，希望能带来趣味体验",

    },
   3: {
        title: "Rain",
        videos: [
            {src: "asset/videos/main3.mp4", desc: "主展示视频"},
        ],
        images: [
            {src: "/asset/videos/rain4.mp4", desc: "雨滴效果研究"},

        ],
        description: "Rain项目通过模拟自然雨滴不同的时间和节律，实现不同时段，小雨细微，中雨淅淅沥沥，大雨如瀑的形态。"
    },
    4: {
        title: "Free Hand Drawing",
        videos: [
            {src: "asset/img/Group 4.png", desc: "主展示视频"},
        ],
        images: [
            {src: "asset/videos/main4.mp4", desc: "概念草图"},

        ],
        description: "Free Hand Drawing项目项目是一个基于动作捕捉和数字绘画的创新系统，支持用户通过肢体动作在虚拟画布上实现自由创作。将物理空间动作转化为数字笔触，让艺术表达有更多互动趣味。"
    }
};

 // 页面导航功能
        document.addEventListener('DOMContentLoaded', function() {
            document.querySelector('.close-resume').addEventListener('click', function() {
            showPage('home');
            });
 

            // 页面切换函数
            function showPage(pageId) {
                // 隐藏所有页面
                document.querySelectorAll('.page').forEach(page => {
                    page.classList.remove('active');
                });
                
                // 显示目标页面
                document.getElementById(pageId).classList.add('active');
                
                // 更新导航按钮状态
                document.querySelectorAll('.nav-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                if (pageId === 'work-detail') {
                    document.getElementById('detail-nav').style.display = 'flex';
                    document.getElementById('detail-nav').classList.add('active');
                } else if(pageId ==='about'){
                    document.getElementById('detail-mav').style.display = 'none';
                    const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
                    if (navItem) navItem.classList.add('active');
                } else {
                    document.getElementById('detail-nav').style.display = 'none';
                    const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
                    if (navItem) navItem.classList.add('active');
                }
                
            }
            
            // 底部导航点击事件
            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('click', function() {
                    const pageId = this.getAttribute('data-page');
                    showPage(pageId);
                });
            });
            
            // 作品项点击事件
            document.querySelectorAll('.work-item').forEach(item => {
                item.addEventListener('click', function() {
                    const workId = this.getAttribute('data-work');
                    loadWorkDetail(workId);
                    showPage('work-detail');
                });
            });
            
            // 返回按钮事件
            document.querySelector('.back-btn').addEventListener('click', function() {
                showPage('works-list');
            });
            
            // 向下箭头点击事件 - 现在可以正确跳转
            const downArrow = document.querySelector('.down-arrow i');
            if (downArrow) {
                downArrow.addEventListener('click', function() {
                    showPage('works-list');
                });
            }
        });

        // 加载作品详情
        function loadWorkDetail(workId) {
            const work = works[workId];
            if (!work) return;
            
            // 设置作品标题
            document.getElementById('detail-title').textContent = work.title;
            
            // 设置作品描述
            document.getElementById('creation-description').textContent = work.description;
            
            // 设置主视频
            const mainVideo = document.getElementById('main-video');
            if (work.videos.length > 0) {
                mainVideo.src = work.videos[0].src;
                mainVideo.load(); // 加载视频
            }

            // 加载画廊内容
            updateGallery(work, 0);
        }

        // 更新画廊显示
        function updateGallery(work, index) {
            const gallerySlide = document.getElementById('current-slide');
            const indicators = document.getElementById('indicators');
            
            // 清除现有内容
            gallerySlide.innerHTML = '';
            indicators.innerHTML = '';
            
            // 创建媒体元素
            const src = work.images[index].src;
            let mediaElement;
            
            if (src.endsWith('.mp4') || src.endsWith('.mov')) {
                mediaElement = document.createElement('video');
                mediaElement.autoplay = true;
                mediaElement.muted = true;
                mediaElement.loop = true;
                mediaElement.controls = false;
            } else {
                mediaElement = document.createElement('img');
            }
            
            mediaElement.src = src;
            mediaElement.className = 'gallery-media';
            gallerySlide.appendChild(mediaElement);
            
            // 创建描述
            const desc = document.createElement('p');
            desc.textContent = work.images[index].desc;
            desc.className = 'gallery-desc';
            gallerySlide.appendChild(desc);
            
            // 创建指示点
            work.images.forEach((_, i) => {
                const indicator = document.createElement('div');
                indicator.className = 'indicator';
                if (i === index) indicator.classList.add('active');
                indicator.addEventListener('click', () => updateGallery(work, i));
                indicators.appendChild(indicator);
            });
            
            // 添加上一张/下一张导航
            let currentIndex = index;
            
            // 左箭头
            document.querySelector('.gallery-nav.left').addEventListener('click', function() {
                currentIndex = (currentIndex - 1 + work.images.length) % work.images.length;
                updateGallery(work, currentIndex);
            });
            
            // 右箭头
            document.querySelector('.gallery-nav.right').addEventListener('click', function() {
                currentIndex = (currentIndex + 1) % work.images.length;
                updateGallery(work, currentIndex);
            });
        }