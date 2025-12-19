// 언어 전환 기능
let currentLang = localStorage.getItem('language') || 'ko';

function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // 모든 data 속성을 가진 요소 업데이트
    document.querySelectorAll('[data-ko][data-en]').forEach(element => {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            // input/textarea는 placeholder만 처리
            return;
        }
        
        const koText = element.getAttribute('data-ko');
        const enText = element.getAttribute('data-en');
        
        if (lang === 'ko') {
            // <br> 태그가 포함된 경우 innerHTML 사용
            if (koText.includes('<br>')) {
                element.innerHTML = koText;
            } else {
                element.textContent = koText;
            }
        } else {
            // <br> 태그가 포함된 경우 innerHTML 사용
            if (enText.includes('<br>')) {
                element.innerHTML = enText;
            } else {
                element.textContent = enText;
            }
        }
    });
    
    // 언어 버튼 활성화 상태 업데이트
    document.getElementById('langKo').classList.toggle('active', lang === 'ko');
    document.getElementById('langEn').classList.toggle('active', lang === 'en');
    
    // HTML lang 속성 업데이트
    document.documentElement.lang = lang;
    
    // 제목 업데이트
    if (lang === 'ko') {
        document.title = '포트폴리오 | Portfolio';
    } else {
        document.title = 'Portfolio | 포트폴리오';
    }
}

// 언어 버튼 이벤트 리스너
document.getElementById('langKo').addEventListener('click', () => updateLanguage('ko'));
document.getElementById('langEn').addEventListener('click', () => updateLanguage('en'));

// 페이지 로드 시 저장된 언어 적용
updateLanguage(currentLang);

// 모바일 메뉴 토글
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 메뉴 링크 클릭 시 모바일 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 스크롤 시 네비게이션 바 스타일 변경
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 관찰할 요소들
const animateElements = document.querySelectorAll('.project-card, .contact-form');
animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// 연락처 폼 처리
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // 폼 데이터 가져오기
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // 실제 프로젝트에서는 여기서 서버로 데이터를 전송합니다
    console.log('폼 제출:', formData);
    
    // 성공 메시지 표시
    const submitButton = contactForm.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    
    const successText = currentLang === 'ko' ? '전송 완료!' : 'Sent!';
    submitButton.textContent = successText;
    submitButton.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    submitButton.disabled = true;
    
    // 폼 리셋
    contactForm.reset();
    
    // 3초 후 원래 상태로 복원
    setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.style.background = 'linear-gradient(135deg, #065f46, #047857)';
        submitButton.disabled = false;
    }, 3000);
    
    // 알림 (선택사항)
    const notificationText = currentLang === 'ko' 
        ? '메시지가 성공적으로 전송되었습니다!' 
        : 'Message sent successfully!';
    showNotification(notificationText);
});

// 알림 함수
function showNotification(message) {
    // 간단한 알림 생성
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #065f46, #047857);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // 스타일 시트에 애니메이션 추가 (없는 경우)
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // 3초 후 제거
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// 페이지 로드 시 스크롤 위치 초기화
window.addEventListener('load', () => {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }, 100);
        }
    }
});

// 프로젝트 카드 호버 효과 강화
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

