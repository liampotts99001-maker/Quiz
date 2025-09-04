const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score-display');
const targetRadius = 100;
let score = 0;

// টার্গেটের কেন্দ্র
const targetX = canvas.width / 2;
const targetY = canvas.height / 2;

function drawTarget() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // টার্গেটের রিং আঁকা
    ctx.beginPath();
    ctx.arc(targetX, targetY, targetRadius, 0, 2 * Math.PI);
    ctx.fillStyle = '#ff4d4d'; // লাল
    ctx.fill();

    ctx.beginPath();
    ctx.arc(targetX, targetY, targetRadius * 0.7, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff'; // সাদা
    ctx.fill();

    ctx.beginPath();
    ctx.arc(targetX, targetY, targetRadius * 0.4, 0, 2 * Math.PI);
    ctx.fillStyle = '#ff4d4d'; // লাল
    ctx.fill();
    
    // টার্গেটের কেন্দ্র (বুলসআই)
    ctx.beginPath();
    ctx.arc(targetX, targetY, targetRadius * 0.1, 0, 2 * Math.PI);
    ctx.fillStyle = '#000'; // কালো
    ctx.fill();
}

function handleShot(event) {
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    // টার্গেটের কেন্দ্র থেকে ক্লিকের দূরত্ব হিসাব করা
    const distance = Math.sqrt(Math.pow(targetX - clickX, 2) + Math.pow(targetY - clickY, 2));

    let points = 0;
    if (distance < targetRadius * 0.1) {
        points = 100; // বুলসআই
    } else if (distance < targetRadius * 0.4) {
        points = 50;
    } else if (distance < targetRadius * 0.7) {
        points = 20;
    } else if (distance < targetRadius) {
        points = 10;
    }

    score += points;
    scoreDisplay.textContent = `আপনার স্কোর: ${score}`;

    // শট দেখানোর জন্য একটি ছোট বৃত্ত আঁকা
    ctx.beginPath();
    ctx.arc(clickX, clickY, 5, 0, 2 * Math.PI);
    ctx.fillStyle = 'blue';
    ctx.fill();
    
    // 2 সেকেন্ড পর ক্যানভাস পরিষ্কার করা
    setTimeout(drawTarget, 2000);
}

// গেম শুরু
canvas.addEventListener('click', handleShot);
drawTarget();

// কুইজ শেষ হলে টেলিগ্রাম বটকে স্কোর পাঠানো
function sendScoreToBot() {
    if (window.Telegram.WebApp) {
        const data = { score: score };
        window.Telegram.WebApp.sendData(JSON.stringify(data));
    } else {
        console.log("Telegram WebApp not found. Data not sent.", score);
    }
}

// ধরুন, 3টি শটের পর গেম শেষ
let shotCount = 0;
canvas.addEventListener('click', () => {
    shotCount++;
    if (shotCount >= 3) {
        // গেম শেষ হলে স্কোর পাঠানো
        setTimeout(sendScoreToBot, 2500);
    }
});