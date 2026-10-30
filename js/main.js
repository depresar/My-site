// Анимация fade-up при скролле
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

// Аккордеон FAQ
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(otherItem => {
            otherItem.classList.remove('active');
            otherItem.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// Выпадающее мобильное меню (окно)
const burgerBtn = document.getElementById('burgerMenu');
const navRight = document.getElementById('navRight');
const links = document.querySelectorAll('.nav-link');

function toggleMenu() {
    burgerBtn.classList.toggle('active');
    navRight.classList.toggle('active');
}

burgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
});

links.forEach(link => {
    link.addEventListener('click', () => {
        if(navRight.classList.contains('active')) toggleMenu();
    });
});

document.addEventListener('click', (e) => {
    if (navRight.classList.contains('active') && !navRight.contains(e.target) && e.target !== burgerBtn) {
        toggleMenu();
    }
});

// Анимация чисел
const counters = document.querySelectorAll('.counter');
let animated = false;

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
            animated = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000;
                const step = target / (duration / 16);

                let current = 0;
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });
        }
    });
}, { threshold: 0.5 });

if (document.querySelector('.stats')) {
    counterObserver.observe(document.querySelector('.stats'));
}

// Динамический блик по скроллу
const glowWrapper = document.getElementById('glow-wrapper');
function updateGlowPosition() {
    const scrollTop = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollPercent = Math.min(1, Math.max(0, scrollTop / docHeight));

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const angleX = scrollPercent * Math.PI * 3;
    const angleY = scrollPercent * Math.PI * 2;

    const x = (vw / 2) + (vw / 2.5) * Math.sin(angleX);
    const y = (vh / 2) + (vh / 3) * Math.cos(angleY);

    glowWrapper.style.transform = `translate(${x}px, ${y}px)`;
}
window.addEventListener('scroll', updateGlowPosition);
window.addEventListener('resize', updateGlowPosition);
updateGlowPosition();

// Логика Модального окна
const quizOverlay = document.getElementById('quizOverlay');
const quizFormContainer = document.getElementById('quizFormContainer');
const quizSuccessContainer = document.getElementById('quizSuccessContainer');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

function openQuiz() {
    quizOverlay.classList.add('active');
    quizFormContainer.style.display = 'block';
    quizSuccessContainer.style.display = 'none';
}

function closeQuiz() {
    quizOverlay.classList.remove('active');
}

quizOverlay.addEventListener('click', (e) => {
    if (e.target === quizOverlay) closeQuiz();
});

// Отправка заявки. Сервис приёма заявок пока не подключён —
// когда выберем новый, нужно будет реализовать только эту функцию.
async function sendLead(message) {
    throw new Error('Сервис приёма заявок не подключён');
}

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Отправка...';
    submitBtn.disabled = true;

    const name = document.getElementById('userName').value;
    const contact = document.getElementById('userContact').value;
    const task = document.getElementById('userTask').value;

    const message = `🔥 Новая заявка с сайта:\n\n👤 Имя: ${name}\n💬 Связь: ${contact}\n📋 Задача: ${task}`;

    try {
        await sendLead(message);

        // Показываем сообщение об успехе
        quizFormContainer.style.display = 'none';
        quizSuccessContainer.style.display = 'block';
        contactForm.reset();

        setTimeout(() => {
            closeQuiz();
        }, 4000);

    } catch (error) {
        alert('Не удалось отправить заявку. Пожалуйста, напишите мне напрямую в Telegram: @iwebdsgn');
        console.error(error);
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
});
