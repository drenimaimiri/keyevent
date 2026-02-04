const cuteMessages = [
    "💕 You make my heart skip a beat!",
    "🌹 You're the sweetest Valentine ever!",
    "💝 I'm so lucky to have you!",
    "🦄 You're magical and amazing!",
    "🌟 You brighten up my world!",
    "🍓 You're sweeter than candy!",
    "🌈 You make everything colorful!",
    "🎀 You're the perfect gift!",
    "🦋 You make my heart flutter!",
    "⭐ You're my favorite person!"
];

let noButtonSize = 1;
let noButtonMoves = 0;

function createFloatingHeart() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 6 + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

function createHeartRain() {
    const heartRain = document.querySelector('.heart-rain');
    heartRain.classList.add('active');
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'falling-heart';
            heart.innerHTML = ['💕', '💖', '💗', '💝', '💓', '💘'][Math.floor(Math.random() * 6)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heartRain.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
    
    setTimeout(() => {
        heartRain.classList.remove('active');
    }, 8000);
}

function handleYes() {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const resultMessage = document.getElementById('result-message');
    const messageText = document.getElementById('message-text');
    
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    messageText.innerHTML = '💖 YAY! You made me the happiest! 💖';
    
    resultMessage.innerHTML = `
        <h2>💕 Valentine's Message 💕</h2>
        <p>${cuteMessages[Math.floor(Math.random() * cuteMessages.length)]}</p>
        <p style="margin-top: 1rem;">🌹 Love you forever! 🌹</p>
    `;
    resultMessage.classList.remove('hidden');
    resultMessage.classList.add('show');
    
    createHeartRain();
    
    document.body.style.background = 'linear-gradient(135deg, #ff1493, #ff69b4, #ffb6d9)';
    
    for (let i = 0; i < 20; i++) {
        setTimeout(createFloatingHeart, i * 200);
    }
}

function handleNo() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const messageText = document.getElementById('message-text');
    
    noButtonMoves++;
    noButtonSize = Math.max(0.2, noButtonSize - 0.15);
    
    noBtn.style.transform = `scale(${noButtonSize})`;
    yesBtn.style.transform = `scale(${1 + (noButtonMoves * 0.3)})`;
    
    yesBtn.style.padding = `${1 + (noButtonMoves * 0.1)}rem ${2 + (noButtonMoves * 0.2)}rem`;
    yesBtn.style.fontSize = `${1.2 + (noButtonMoves * 0.1)}rem`;
    
    const noButtonTexts = [
        "No",
        "Please? 🥺",
        "Pretty please? 💕",
        "Don't say no! 🥺",
        "I'll be sad! 😢",
        "Pretty please? 🙏",
        "Say yes! 🌟",
        "You want to! 😉",
        "Please please! 🥺💕",
        "Begging you! 🙏💔",
        "Don't break me! 😢",
        "Just say yes! 💖"
    ];
    
    noBtn.innerHTML = noButtonTexts[Math.min(noButtonMoves - 1, noButtonTexts.length - 1)];
    
    if (noButtonMoves >= 3) {
        noBtn.style.position = 'absolute';
        const maxX = window.innerWidth - noBtn.offsetWidth - 50;
        const maxY = window.innerHeight - noBtn.offsetHeight - 50;
        
        noBtn.style.left = Math.random() * maxX + 'px';
        noBtn.style.top = Math.random() * maxY + 'px';
    }
    
    if (noButtonMoves >= 12) {
        messageText.innerHTML = "Okay, okay... I'll take that as a maybe! 😊";
        setTimeout(() => {
            handleYes();
        }, 2000);
    }
    
    createFloatingHeart();
}

document.addEventListener('DOMContentLoaded', function() {
    setInterval(createFloatingHeart, 2000);
    
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingHeart, i * 400);
    }
    
    const messageText = document.getElementById('message-text');
    messageText.innerHTML = '💝 Will you be my Valentine? 💝';
});