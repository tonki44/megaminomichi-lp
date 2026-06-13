// ==========================================
// 🧚‍♂️ 天使のスクロール連動ターン
// ==========================================
window.addEventListener('scroll', () => {
    const fairyImages = [
        'images/fairies/fairie-1/syoumen1.png',
        'images/fairies/fairie-1/migi.png',
        'images/fairies/fairie-1/ushiro.png',
        'images/fairies/fairie-1/hidari.png'
    ];

    const fairyImage = document.querySelector('#scrolling-fairy img');
    if (fairyImage) {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const loopDistance = 600;
        const currentProgress = scrollTop % loopDistance;
        let imageIndex = 0;

        if (currentProgress < 300) {
            imageIndex = 0; 
        } else if (currentProgress < 400) {
            imageIndex = 1; 
        } else if (currentProgress < 500) {
            imageIndex = 2; 
        } else {
            imageIndex = 3; 
        }
        fairyImage.src = fairyImages[imageIndex];
    }
});


// ==========================================
// ✍️ 画面が読み込まれたらスタートする演出一式
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    
    // ------------------------------------------
    // 🎯 1つ目のタイピング演出
    // ------------------------------------------
    const message = "私たちは巡る宇宙という意識";
    const typingBox = document.querySelector('.typing-box');
    const typingTextElement = document.getElementById('typing-text');
    let index = 0;
    let hasStarted = false;

    function typeNextChar() {
        if (!typingTextElement) return; 
        if (index < message.length) {
            let currentChar = message.charAt(index);
            if (currentChar === "\n") {
                typingTextElement.innerHTML += "<br>";
            } else {
                typingTextElement.innerHTML += currentChar;
            }
            index++;
            setTimeout(typeNextChar, 150);
        }
    }

    const observerOptions = {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasStarted) {
                hasStarted = true;
                typeNextChar();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (typingBox && typingTextElement) {
        observer.observe(typingBox);
    }


    // ------------------------------------------
    // 🎯 2つ目のタイピング演出（キャンドル）
    // ------------------------------------------
    const text2 = "私とは意識\n認識していない無意識も含めた意識です";
    const typingBox2 = document.getElementById('typing-box-2-zone'); 
    const typingText2 = document.getElementById('typing-text-2');
    let index2 = 0;
    let hasStarted2 = false;

    function typeWriter2() {
        if (!typingText2) return; 
        if (index2 < text2.length) {
            let currentChar = text2.charAt(index2);
            if (currentChar === "\n") {
                typingText2.innerHTML += "<br>";
            } else {
                typingText2.innerHTML += currentChar;
            }
            index2++;
            setTimeout(typeWriter2, 150);
        }
    }

    const observerOptions2 = {
        root: null,
        rootMargin: "-30% 0px -30% 0px",
        threshold: 0
    };

    const observer2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasStarted2) {
                hasStarted2 = true;
                setTimeout(typeWriter2, 300);
            }
        });
    }, observerOptions2);

    if (typingBox2 && typingText2) {
        observer2.observe(typingBox2);
    }

    
/// ------------------------------------------
    // 🌸 新・申し込みボタン：フラッシュ感を完全排除！全員がいっせいに「じわ〜っ」と咲き誇る魔法（2秒遷移）
    // ------------------------------------------
    const trigger = document.getElementById('butterfly-trigger');
    const stage = document.getElementById('butterfly-stage');

    if (trigger && stage) {
        trigger.addEventListener('click', function(e) {
            e.preventDefault(); 
            const targetUrl = this.getAttribute('href');

            // 演出に使用する画像
            const launchItems = [
                { src: 'images/backgrounds/dot.png',   type: 'dot' },
                { src: 'images/backgrounds/hana.png',  type: 'hana' },
                { src: 'images/backgrounds/hana2.png', type: 'hana2' },
                { src: 'images/backgrounds/hana3.png', type: 'hana3' },
                { src: 'images/fairies/rokubousei/rokubousei.png', type: 'rokubousei' }
            ];

            const rect = trigger.getBoundingClientRect();
            const buttonCenterX = rect.left + rect.width / 2;
            const buttonCenterY = rect.top + rect.height / 2;

            const totalParticles = 25; 

            for (let i = 0; i < totalParticles; i++) {
                // 💡 フラッシュの原因だった「i * 40」のバラバラ出現を廃止！
                // 全員が一斉に、あるいはごくわずかな空気の揺らぎ（ランダムな一瞬）だけで同時にじわっと現れます
                setTimeout(() => {
                    const itemData = launchItems[i % launchItems.length];
                    const item = document.createElement('img');
                    
                    item.src = itemData.src;
                    item.className = 'flying-flower-particle';

                    item.style.position = 'fixed';
                    item.style.left = `${buttonCenterX}px`;
                    item.style.top = `${buttonCenterY}px`;
                    item.style.transformOrigin = 'center center';

                    // 指定の方向（hana=20度, hana2=180度, hana3=240度）
                    let baseAngle = 0;
                    if (itemData.type === 'hana') {
                        baseAngle = 20;   
                    } else if (itemData.type === 'hana2') {
                        baseAngle = 180;  
                    } else if (itemData.type === 'hana3') {
                        baseAngle = 240;  
                    } else {
                        baseAngle = Math.random() * 360; 
                    }

                    const finalAngleRad = (baseAngle + (Math.random() * 20 - 10)) * (Math.PI / 180);
                    
                    // ⏱️ 寿命を「1.8秒〜2.0秒」に少し伸ばし、よりスローモーションに
                    const durationMs = 1800 + Math.random() * 200;

                    const travelDistance = 150 + Math.random() * 100; 
                    const targetX = Math.cos(finalAngleRad) * travelDistance;
                    const targetY = Math.sin(finalAngleRad) * travelDistance;

                    let startScale = 0;      
                    let endScale = 0;        
                    let maxRotation = 0;     

                    const rotateDirection = Math.random() > 0.5 ? 1 : -1;

                    if (itemData.type === 'rokubousei') {
                        // ✨ 六芒星：ゆっくり回りながら大迫力の3.6倍（3倍化）
                        startScale = 1.2;    
                        endScale = 3.6;      
                        maxRotation = (45 + Math.floor(Math.random() * 45)) * rotateDirection; 
                    } else {
                        // 🌸 通常のお花やドット：こちらも「0」から「2.6倍」までじわじわ拡大
                        startScale = 0;
                        endScale = 2.0 + Math.random() * 0.6; 
                        maxRotation = (180 + Math.floor(Math.random() * 180)) * rotateDirection; // お花の回転も少し優しく
                    }

                    // 🎬 アニメーション：フラッシュ感を無くし、開始から終わりまで滑らかなイージングに統一
                    item.animate([
                        {
                            opacity: 0,
                            transform: `translate(-50%, -50%) translate(0px, 0px) scale(${startScale}) rotate(0deg)`
                        },
                        {
                            opacity: 1,
                            offset: 0.3 // 30%の時間をかけて、深呼吸するように「じわーーっ」と最大不透明度に
                        },
                        {
                            opacity: 1,
                            offset: 0.65
                        },
                        {
                            opacity: 0,
                            transform: `translate(-50%, -50%) translate(${targetX}px, ${targetY}px) scale(${endScale}) rotate(${maxRotation}deg)`
                        }
                    ], {
                        duration: durationMs,
                        easing: 'cubic-bezier(0.25, 1, 0.5, 1)', // 最初から最後までトゲのない、一番滑らかでゆったりした減速カーブ
                        fill: 'forwards'
                    });

                    stage.appendChild(item);

                    setTimeout(() => { item.remove(); }, durationMs + 50);

                }, Math.random() * 150); // 💡 わずかな「空気のゆらぎ（最大0.15秒）」だけで、ほぼ同時に咲き始めます
            }

            // 2.0秒後に画面遷移
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 2000); 
        });
    }
});


// ==========================================
// 📜 スクロール魔法：ページの1/3と2/3で背景に「じわ〜っ」と一斉に咲かせる（ゆったり統一版）
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const bgStage = document.getElementById('butterfly-stage');
    if (!bgStage) return;

    const scrollItems = [
        { src: 'images/backgrounds/dot.png',   type: 'dot' },
        { src: 'images/backgrounds/hana.png',  type: 'hana' },
        { src: 'images/backgrounds/hana2.png', type: 'hana2' },
        { src: 'images/backgrounds/hana3.png', type: 'hana3' },
        { src: 'images/fairies/rokubousei/rokubousei.png', type: 'rokubousei' }
    ];

    let hasFiredOneThird = false;
    let hasFiredTwoThirds = false;

    function bloomAtLocation(centerX, centerY) {
        const totalBloom = 10; 

        for (let i = 0; i < totalBloom; i++) {
            setTimeout(() => {
                const itemData = scrollItems[i % scrollItems.length];
                const item = document.createElement('img');
                item.src = itemData.src;
                item.className = 'flying-flower-particle';

                item.style.position = 'fixed';
                item.style.left = `${centerX}px`;
                item.style.top = `${centerY}px`;
                item.style.transformOrigin = 'center center';

                const angleRad = (i * (360 / totalBloom) + Math.random() * 20) * (Math.PI / 180);
                const durationMs = 2000 + Math.random() * 300; // スクロールも長めに

                const travelDistance = 50 + Math.random() * 70;
                const targetX = Math.cos(angleRad) * travelDistance;
                const targetY = Math.sin(angleRad) * travelDistance;

                let startScale = 0;
                let endScale = 0;
                let maxRotation = 0;
                const rotateDirection = Math.random() > 0.5 ? 1 : -1;

                if (itemData.type === 'rokubousei') {
                    startScale = 1.1;
                    endScale = 3.3; 
                    maxRotation = (40 + Math.floor(Math.random() * 40)) * rotateDirection;
                } else {
                    startScale = 0;
                    endScale = 2.0 + Math.random() * 0.6;
                    maxRotation = (180 + Math.floor(Math.random() * 120)) * rotateDirection;
                }

                item.animate([
                    {
                        opacity: 0,
                        transform: `translate(-50%, -50%) translate(0px, 0px) scale(${startScale}) rotate(0deg)`
                    },
                    {
                        opacity: 0.9,
                        offset: 0.3 // じわーーっと登場
                    },
                    {
                        opacity: 0.9,
                        offset: 0.65
                    },
                    {
                        opacity: 0,
                        transform: `translate(-50%, -50%) translate(${targetX}px, ${targetY}px) scale(${endScale}) rotate(${maxRotation}deg)`
                    }
                ], {
                    duration: durationMs,
                    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                    fill: 'forwards'
                });

                bgStage.appendChild(item);

                setTimeout(() => { item.remove(); }, durationMs + 50);
            }, Math.random() * 150); // 💡 同時開花
        }
    }

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;

        const totalScrollRange = scrollHeight - windowHeight;
        if (totalScrollRange <= 0) return;

        const currentProgress = scrollTop / totalScrollRange;
        const screenCenterX = window.innerWidth / 2;

        if (currentProgress >= 0.33 && !hasFiredOneThird) {
            hasFiredOneThird = true;
            bloomAtLocation(screenCenterX, windowHeight * 0.4);
        }

        if (currentProgress >= 0.66 && !hasFiredTwoThirds) {
            hasFiredTwoThirds = true;
            bloomAtLocation(screenCenterX, windowHeight * 0.6);
        }

        if (scrollTop < 50) {
            hasFiredOneThird = false;
            hasFiredTwoThirds = false;
        }
    });
});


// ==========================================
// 🖼️ タイトル画像の両脇：6秒ごとに「じわ〜っ」と優雅に咲き誇る（ゆったり統一版）
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const titleStage = document.getElementById('butterfly-stage');
    if (!titleStage) return;

    const titleItems = [
        { src: 'images/backgrounds/dot.png',   type: 'dot' },
        { src: 'images/backgrounds/hana.png',  type: 'hana' },
        { src: 'images/backgrounds/hana2.png', type: 'hana2' },
        { src: 'images/backgrounds/hana3.png', type: 'hana3' },
        { src: 'images/fairies/rokubousei/rokubousei.png', type: 'rokubousei' }
    ];

    function bloomAtTitleSide(baseX, baseY, sideSign) {
        for (let i = 0; i < 5; i++) { 
            setTimeout(() => {
                const itemData = titleItems[Math.floor(Math.random() * titleItems.length)];
                const item = document.createElement('img');
                item.src = itemData.src;
                item.className = 'flying-flower-particle';

                item.style.position = 'fixed';
                item.style.left = `${baseX + (Math.random() * 40 - 20)}px`;
                item.style.top = `${baseY + (Math.random() * 60 - 30)}px`;
                item.style.transformOrigin = 'center center';

                const angleRad = (Math.random() * 360) * (Math.PI / 180);
                const durationMs = 2200 + Math.random() * 300; // タイトルもさらにスローに

                const travelDistance = 30 + Math.random() * 50;
                const targetX = Math.cos(angleRad) * travelDistance;
                const targetY = Math.sin(angleRad) * travelDistance;

                let startScale = 0;
                let endScale = 0;
                let maxRotation = 0;
                const rotateDirection = Math.random() > 0.5 ? 1 : -1;

                if (itemData.type === 'rokubousei') {
                    startScale = 1.0;
                    endScale = 3.0; 
                    maxRotation = (40 + Math.floor(Math.random() * 40)) * rotateDirection;
                } else {
                    startScale = 0;
                    endScale = 1.8 + Math.random() * 0.5; 
                    maxRotation = (180 + Math.floor(Math.random() * 120)) * rotateDirection;
                }

                item.animate([
                    {
                        opacity: 0,
                        transform: `translate(-50%, -50%) translate(0px, 0px) scale(${startScale}) rotate(0deg)`
                    },
                    {
                        opacity: 0.85, 
                        offset: 0.3 // じわーーっと登場
                    },
                    {
                        opacity: 0.85,
                        offset: 0.65
                    },
                    {
                        opacity: 0,
                        transform: `translate(-50%, -50%) translate(${targetX}px, ${targetY}px) scale(${endScale}) rotate(${maxRotation}deg)`
                    }
                ], {
                    duration: durationMs,
                    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                    fill: 'forwards'
                });

                titleStage.appendChild(item);

                setTimeout(() => { item.remove(); }, durationMs + 50);
            }, Math.random() * 150); // 💡 同時開花
        }
    }

    function triggerTitleBloom() {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        const leftSideX = screenWidth * 0.25; 
        const rightSideX = screenWidth * 0.75;
        const titleY = screenHeight * 0.28; 

        bloomAtTitleSide(leftSideX, titleY, -1);
        
        // 🕯️ 左右の間隔だけは、美しい呼吸感を守るために「0.4秒」だけ上品にずらします
        setTimeout(() => {
            bloomAtTitleSide(rightSideX, titleY, 1);
        }, 400);
    }

    setTimeout(triggerTitleBloom, 2000);
    setInterval(triggerTitleBloom, 6000);
});