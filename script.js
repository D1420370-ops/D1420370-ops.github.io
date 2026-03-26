const storyData = {
    start: {
        text: "放學後的圖書館，夕陽灑在窗邊。你找了個安靜的角落坐下，卻看到一直暗戀的學長正在附近的書架找書，結果他不小心把一本書掉在你的腳邊。",
        choices: [
            { text: "撿起來，帶著燦爛的笑容遞給他！", target: "smile" },
            { text: "太緊張了，一陣慌亂中居然不小心踩到了那本書...", target: "step" }
        ]
    },
    smile: {
        text: "學長接過書，溫柔地對你笑了笑：『謝謝妳。這本書我也找滿久的，妳也喜歡看這類型的書嗎？』",
        choices: [
            { text: "『對呀！我也很喜歡閱讀。』", target: "study" },
            { text: "『其實...我是為了看學長才來圖書館的！』", target: "end_direct" }
        ]
    },
    step: {
        text: "學長露出了驚訝的表情。你連忙瘋狂道歉，但他卻忍不住笑了出來：『沒關係啦，妳的反應也太可愛了吧。』",
        choices: [
            { text: "為了賠罪，提議請學長喝杯咖啡。", target: "cafe" },
            { text: "實在覺得太丟臉了，轉身拔腿就跑！", target: "end_escape" }
        ]
    },
    study: {
        text: "學長眼睛一亮：『那太好了！這個週末我要準備期中考，一個人看書滿無聊的，要不要一起來圖書館讀書？』",
        choices: [
            { text: "『好啊好啊！我很樂意！』", target: "end_study" },
            { text: "『抱歉學長，我這週末剛好家裡有事...』", target: "end_miss" }
        ]
    },
    cafe: {
        text: "你們一起來到了學校附近的咖啡廳，學長和你聊得很投機，氣氛意外地好。他溫柔地看著你喝咖啡的樣子，似乎在期待什麼。",
        choices: [
            { text: "鼓起勇氣，伴隨著咖啡的香氣向學長告白！", target: "end_coffee" },
            { text: "依然太緊張了，只敢聊一些天氣和下週考試的話題。", target: "end_friend" }
        ]
    }
};

const endingsData = {
    end_direct: {
        title: "大結局：直球對決！",
        desc: "學長瞬間滿臉通紅，完全沒料到你會這麼直接。他結結巴巴地摸著頭說：『那...那等一下離開圖書館，要不要一起去吃晚餐？』雖然場面有點害羞，但也算是成功邁出戀愛的第一步了！"
    },
    end_escape: {
        title: "壞結局：逃跑的灰姑娘",
        desc: "你跑得太快，竟然在圖書館門口掉了一隻鞋子！雖然情節像灰姑娘，但學長並沒有拿著鞋子來找你，因為他被圖書館管理員叫去登記遺失物了...這份暗戀也無疾而終。"
    },
    end_study: {
        title: "真結局：圖書館約會",
        desc: "週末的圖書館裡，你們比肩而坐。雖然都在看書，但時不時會相視一笑。兩人的距離不知不覺拉近，這不只是一次讀書會，更是段甜蜜校園戀情的開始！"
    },
    end_miss: {
        title: "遺憾結局：完美的擦肩而過",
        desc: "你委婉地拒絕了，學長以為你對他沒興趣，之後在校園見面也只是點頭之交。有時候，因為一時的膽怯錯過了一次機會，就錯過了整段緣分啊。"
    },
    end_coffee: {
        title: "好結局：咖啡味的微甜告白",
        desc: "聽完你的告白，學長差點被咖啡嗆到！但他咳了兩聲後，紅著臉笑著對你說：『其實...我也注意妳很久了。』浪漫的校園戀愛在此刻正式展開！"
    },
    end_friend: {
        title: "普通結局：純友誼的誕生",
        desc: "你們聊了一個下午的微積分和天氣。學長覺得妳是個很好聊天的『好哥們』。雖然相處起來很自然，但好像完全偏離了戀愛的軌道啊！再接再厲吧！"
    }
};

// DOM Elements
const screens = {
    welcome: document.getElementById('welcome-screen'),
    story: document.getElementById('story-screen'),
    ending: document.getElementById('ending-screen')
};

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const storyTextEl = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');

const endingTitleEl = document.getElementById('ending-title');
const endingDescEl = document.getElementById('ending-desc');

// Initialize
function init() {
    startBtn.addEventListener('click', () => {
        switchScreen(screens.welcome, screens.story);
        renderStory('start');
    });

    restartBtn.addEventListener('click', () => {
        switchScreen(screens.ending, screens.welcome);
    });
    
    // Initial canvas setup
    window.addEventListener('resize', drawCanvasBg);
}

// Function to switch between screens
function switchScreen(hideScreen, showScreen) {
    hideScreen.classList.remove('active');
    
    // Small delay to allow CSS reflow
    setTimeout(() => {
        showScreen.classList.add('active');
        if(showScreen === screens.story) {
            drawCanvasBg();
        }
    }, 50);
}

// Function to render story nodes
function renderStory(nodeId) {
    // Check if it's an ending node
    if (nodeId.startsWith('end_')) {
        renderEnding(nodeId);
        return;
    }

    const node = storyData[nodeId];
    
    // Setup text with fade-in animation re-trigger
    storyTextEl.classList.remove('fade-in');
    void storyTextEl.offsetWidth; // trigger reflow to restart animation
    storyTextEl.classList.add('fade-in');

    storyTextEl.innerHTML = `<p>${node.text}</p>`;

    // Render choices
    choicesContainer.innerHTML = '';
    node.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.textContent = choice.text;
        btn.addEventListener('click', () => {
            renderStory(choice.target);
        });
        choicesContainer.appendChild(btn);
    });
    
    // Redraw particles on new node
    drawCanvasBg();
}

// Function to render endings
function renderEnding(endingId) {
    const ending = endingsData[endingId];
    
    endingTitleEl.textContent = ending.title;
    endingDescEl.textContent = ending.desc;

    switchScreen(screens.story, screens.ending);
}

// Draw simple romantic background patterns on canvas
function drawCanvasBg() {
    const canvas = document.getElementById('bg-canvas');
    if(!canvas || !screens.story.classList.contains('active')) return;
    
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    
    // Set canvas dimensions to match the card
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw some stylized sparkles/dots
    const particleCount = 20;
    
    for(let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radius = Math.random() * 3 + 1;
        
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        
        // Match primary theme colors
        ctx.fillStyle = Math.random() > 0.5 ? '#ff8fa3' : '#ffb3c1';
        ctx.globalAlpha = Math.random() * 0.5 + 0.3;
        ctx.fill();
    }
}

// Start application
init();
