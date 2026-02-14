// กดซองจริง
document.getElementById('openBtn').addEventListener('click', () => {
    const envelope = document.getElementById('envelope-img');

    // animation พับเปิดซอง
    envelope.style.transform = 'rotateX(180deg) scaleY(0.9)';

    // หลังจากเปิดซอง 1.5 วินาที → ไปหน้า 2
    setTimeout(() => {
        document.getElementById('page1').style.opacity = 0;
        setTimeout(() => {
            document.getElementById('page1').style.display = 'none';
            document.getElementById('page2').style.opacity = 1;
            document.getElementById('page2').style.pointerEvents = 'auto';
            playMusicFadeIn();
            for(let i=0;i<80;i++){
                setTimeout(createHeart, i*100);
            }
            for(let i=0;i<50;i++){
                setTimeout(createBubble, i*150);
            }
        }, 1000);
    }, 1500);
});

// เอฟเฟคหัวใจ
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.fontSize = (10 + Math.random() * 30) + 'px';
    heart.style.animationDuration = (3 + Math.random() * 5) + 's';
    heart.innerText = '❤️';
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

// เอฟเฟคฟองสบู่
function createBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = Math.random() * 30 + 10;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = Math.random() * window.innerWidth + 'px';
    bubble.style.animationDuration = (4 + Math.random() * 4) + 's';
    document.body.appendChild(bubble);
    setTimeout(() => { bubble.remove(); }, 6000);
}

// เพลง fade in
function playMusicFadeIn() {
    const music = document.getElementById('music');
    music.volume = 0;
    music.play();
    let vol = 0;
    const fade = setInterval(() => {
        vol += 0.01;
        if(vol >= 0.5){
            vol = 0.5;
            clearInterval(fade);
        }
        music.volume = vol;
    }, 100);
}

// ข้อความซ่อน
document.getElementById('showMessageBtn').addEventListener('click', () => {
    const msg = document.getElementById('hiddenMessage');
    msg.style.display = msg.style.display === 'block' ? 'none' : 'block';
});
const messageText = `สุขสันต์วันวาเลนไทน์นะมิ้น
"พี่รู้ว่าบางวันที่เราทะเลาะกันมันไม่มีความสุขเลย มันทำให้โลกหม่นหมอง แต่ทุกครั้งมันก็สอนพี่ให้รู้พี่รักมิ้นมากแค่ไหน 
พี่ต้องพยามเข้าใจมิ้น พี่ต้องตามใจมิ้น พี่ต้องง้อมิ้น ขอบคุณที่ยังอยู่ข้างพี่ แม้บางวันจะมีเรื่องที่พี่ทำให้มิ้นเสียใจวันนี้พี่อยากเริ่มใหม่กับมิ้นอีกครั้ง 
แค่ได้มองหน้า มิ้นก็ทำให้พี่มีแรงมีไฟในเรื่องต่างๆ พี่สัญญาจะดูแลหัวใจมิ้นให้ดีที่สุด
พี่รักมิ้นนะคะ"`;

const messageElement = document.getElementById("hiddenMessage");
const showBtn = document.getElementById("showMessageBtn");

let index = 0;

function typeWriter() {
    if (index < messageText.length) {
        // ตรวจสอบถ้าเป็นขึ้นบรรทัดใหม่ให้ใส่ <br>
        if (messageText.charAt(index) === "\n") {
            messageElement.innerHTML += "<br>";
        } else {
            messageElement.innerHTML += messageText.charAt(index);
        }
        
        index++;
        setTimeout(typeWriter, 60); // <--- ปรับความเร็วตรงนี้ (ตัวเลขน้อย = พิมพ์เร็ว)
    }
}

// เมื่อกดปุ่ม "กดอีกรอบ" ให้เริ่มพิมพ์
showBtn.addEventListener("click", function() {
    messageElement.innerHTML = ""; // ล้างข้อความเก่า
    index = 0; // รีเซ็ตตำแหน่งตัวอักษร
    typeWriter();
    showBtn.style.display = "none"; // ซ่อนปุ่มหลังจากกดแล้วเพื่อให้ดูข้อความได้เต็มที่
});