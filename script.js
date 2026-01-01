// ===== DOM 요소 선택 =====
const loader = document.getElementById('loader');
const header = document.getElementById('header');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

// ===== 로더 =====
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'visible';
        initAnimations();
    }, 1500);
});

// ===== 헤더 스크롤 효과 =====
let lastScrollTop = 0;
let scrollThreshold = 50;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // 스크롤 다운/업에 따른 헤더 표시
    if (scrollTop > scrollThreshold) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// ===== 모바일 메뉴 토글 =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // 메뉴 열릴 때 스크롤 방지
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'visible';
    }
});

// 모바일 메뉴 링크 클릭 시 메뉴 닫기
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'visible';
    });
});

// ===== 부드러운 스크롤 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== 탭 기능 =====
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        // 모든 버튼과 패널에서 active 클래스 제거
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        
        // 클릭된 버튼과 해당 패널에 active 클래스 추가
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// ===== 스크롤 애니메이션 =====
function initAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소에 fade-up 클래스 추가 및 관찰
    const animateElements = document.querySelectorAll(
        '.section-heading, .about-text p, .philosophy-quote, .skills-list, ' +
        '.about-image, .strength-card, .weakness-card, .vision-item, ' +
        '.contact-content > *'
    );

    animateElements.forEach((el, index) => {
        el.classList.add('fade-up');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// ===== 네비게이션 활성 상태 업데이트 =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links ol li a');

function updateActiveNav() {
    const scrollPos = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== 마우스 커서 효과 (선택적) =====
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';

// 커스텀 커서 스타일 추가
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    .custom-cursor {
        width: 20px;
        height: 20px;
        border: 2px solid var(--green);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.15s ease, opacity 0.15s ease;
        opacity: 0;
    }
    
    .custom-cursor.visible {
        opacity: 1;
    }
    
    .custom-cursor.hover {
        transform: scale(1.5);
        background-color: rgba(100, 255, 218, 0.1);
    }
    
    @media (max-width: 768px) {
        .custom-cursor {
            display: none;
        }
    }
`;
document.head.appendChild(cursorStyle);
document.body.appendChild(cursor);

let cursorVisible = false;
let cursorEnlarged = false;

document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX - 10}px`;
    cursor.style.top = `${e.clientY - 10}px`;
    
    if (!cursorVisible) {
        cursor.classList.add('visible');
        cursorVisible = true;
    }
});

document.addEventListener('mouseleave', () => {
    cursor.classList.remove('visible');
    cursorVisible = false;
});

// 링크와 버튼에 호버 효과
const hoverElements = document.querySelectorAll('a, button, .strength-card, .vision-card');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// ===== 섹션 진입 시 번호 카운트업 효과 =====
function countUp(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ===== 콘솔 스타일링 =====
console.log(
    '%c안녕하세요! 👋',
    'color: #64ffda; font-size: 24px; font-weight: bold;'
);
console.log(
    '%c저는 김민수입니다.',
    'color: #ccd6f6; font-size: 16px;'
);
console.log(
    '%c개발자 도구를 열어보시다니, 호기심이 많으시네요! 😄',
    'color: #8892b0; font-size: 14px;'
);

// ===== 이스터에그: Konami 코드 =====
const konamiCode = [
    'ArrowUp', 'ArrowUp', 
    'ArrowDown', 'ArrowDown', 
    'ArrowLeft', 'ArrowRight', 
    'ArrowLeft', 'ArrowRight', 
    'KeyB', 'KeyA'
];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.code === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            // 이스터에그 활성화
            document.body.style.animation = 'rainbow 2s ease infinite';
            const rainbowStyle = document.createElement('style');
            rainbowStyle.textContent = `
                @keyframes rainbow {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(rainbowStyle);
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
            
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// ===== 페이지 가시성 API =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = '보고 싶어요... 💔';
    } else {
        document.title = '김민수 | 소프트웨어 개발자';
    }
});
