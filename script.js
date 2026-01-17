// Course data
const courseData = {
    angular: {
        title: "Angular",
        icon: "A",
        iconClass: "angular",
        description: "Ushbu kursda siz Angular 9 dan to 20-versiyagacha bo'lgan o'zgarishlarni amaliy misollar bilan chuqur o'rganasiz. Kurs yangi boshlovchilar uchun ham, tajribali frontend dasturchilar uchun ham foydali bo'lib, modern Angular arxitekturasi, komponentlar, @Input/@Output, Reactive Forms, HttpClient, va Routing kabi fundamental tushunchalardan boshlab, NgRx bilan state management, Actions, Reducers, Effects va Selectorlarni ham to'liq tushunishga yordam beradi.",
        students: 846,
        rating: 5.0,
        reviews: 12,
        duration: "13 soat 17 daqiqa",
        lessons: 49,
        modules: 7,
        price: "350,000 UZS",
        originalPrice: "350,000 UZS",
        modules_list: [
            {
                title: "1-Modul. Angular asoslari",
                lessons: 6,
                duration: "1.45 soat",
                lessons_list: [
                    { title: "#1. Folder structure", duration: "23:33" },
                    { title: "#2. Understanding component", duration: "19:05" },
                    { title: "#3. Data binding", duration: "17:42" },
                    { title: "#4. Cars features implemented", duration: "16:30" },
                    { title: "#5 Pipe", duration: "12:22" },
                    { title: "#6. Bootstrap", duration: "15:05" }
                ]
            },
            {
                title: "2-Modul. Service, Module & Route",
                lessons: 5,
                duration: "1.30 soat",
                lessons_list: [
                    { title: "#7. Service", duration: "18:45" },
                    { title: "#8. Module", duration: "16:20" },
                    { title: "#9. Routing basics", duration: "20:15" },
                    { title: "#10. Route parameters", duration: "17:30" },
                    { title: "#11. Guards", duration: "17:10" }
                ]
            },
            {
                title: "3-Modul. HTTP & Observables",
                lessons: 4,
                duration: "1.01 soat",
                lessons_list: [
                    { title: "#12. HttpClient setup", duration: "15:20" },
                    { title: "#13. GET requests", duration: "14:45" },
                    { title: "#14. POST requests", duration: "15:30" },
                    { title: "#15. Error handling", duration: "15:25" }
                ]
            },
            {
                title: "4-Modul. Signal & Components",
                lessons: 6,
                duration: "1.20 soat",
                lessons_list: [
                    { title: "#16. Signals intro", duration: "12:15" },
                    { title: "#17. Component interaction", duration: "13:40" },
                    { title: "#18. @Input decorator", duration: "11:50" },
                    { title: "#19. @Output decorator", duration: "13:20" },
                    { title: "#20. ViewChild", duration: "14:15" },
                    { title: "#21. ContentChild", duration: "14:40" }
                ]
            },
            {
                title: "5-Modul. E-Commerce loyiha",
                lessons: 9,
                duration: "3.21 soat",
                lessons_list: [
                    { title: "#22. Project setup", duration: "20:10" },
                    { title: "#23. Header component", duration: "22:30" },
                    { title: "#24. Product list", duration: "25:15" },
                    { title: "#25. Product detail", duration: "23:40" },
                    { title: "#26. Cart functionality", duration: "28:20" },
                    { title: "#27. Checkout page", duration: "26:15" },
                    { title: "#28. Order history", duration: "24:50" },
                    { title: "#29. User authentication", duration: "27:30" },
                    { title: "#30. Final touches", duration: "23:30" }
                ]
            },
            {
                title: "6-Modul. Unit testing",
                lessons: 9,
                duration: "2.04 soat",
                lessons_list: [
                    { title: "#31. Testing introduction", duration: "13:20" },
                    { title: "#32. Component testing", duration: "15:40" },
                    { title: "#33. Service testing", duration: "14:30" },
                    { title: "#34. Pipe testing", duration: "12:15" },
                    { title: "#35. HTTP testing", duration: "16:20" },
                    { title: "#36. Mock data", duration: "13:45" },
                    { title: "#37. E2E testing", duration: "14:20" },
                    { title: "#38. Coverage report", duration: "12:50" },
                    { title: "#39. Best practices", duration: "11:00" }
                ]
            },
            {
                title: "7-Modul. NgRx",
                lessons: 10,
                duration: "2.16 soat",
                lessons_list: [
                    { title: "#40. NgRx introduction", duration: "12:30" },
                    { title: "#41. Store setup", duration: "14:20" },
                    { title: "#42. Actions", duration: "13:15" },
                    { title: "#43. Reducers", duration: "14:40" },
                    { title: "#44. Effects", duration: "15:30" },
                    { title: "#45. Selectors", duration: "13:20" },
                    { title: "#46. Entity adapter", duration: "14:10" },
                    { title: "#47. DevTools", duration: "12:45" },
                    { title: "#48. Real world example", duration: "16:20" },
                    { title: "#49. Best practices", duration: "15:10" }
                ]
            }
        ]
    },
    typescript: {
        title: "TypeScript",
        icon: "TS",
        iconClass: "typescript",
        description: "TypeScript - bu JavaScript'ning superset tili bo'lib, statik tip tekshirish va zamonaviy ECMAScript xususiyatlarini qo'shadi. Bu kursda siz TypeScript'ning asosiy xususiyatlarini o'rganasiz.",
        students: 1234,
        rating: 4.9,
        reviews: 8,
        duration: "8 soat 45 daqiqa",
        lessons: 32,
        modules: 5,
        price: "250,000 UZS",
        originalPrice: "300,000 UZS"
    },
    javascript: {
        title: "JavaScript",
        icon: "JS",
        iconClass: "javascript",
        description: "JavaScript - bu veb-dasturlashning asosi. Bu kursda siz JavaScript'ning barcha asosiy va ilg'or xususiyatlarini o'rganasiz.",
        students: 2567,
        rating: 5.0,
        reviews: 15,
        duration: "16 soat 30 daqiqa",
        lessons: 68,
        modules: 8,
        price: "300,000 UZS",
        originalPrice: "400,000 UZS"
    },
    react: {
        title: "React.js",
        icon: "⚛",
        iconClass: "react",
        description: "React - bu Facebook tomonidan yaratilgan mashhur JavaScript kutubxonasi. Bu kursda siz React'ning barcha xususiyatlarini o'rganasiz.",
        students: 1890,
        rating: 4.8,
        reviews: 11,
        duration: "22 soat 15 daqiqa",
        lessons: 85,
        modules: 10,
        price: "400,000 UZS",
        originalPrice: "500,000 UZS"
    },
    vue: {
        title: "Vue.js",
        icon: "V",
        iconClass: "vue",
        description: "Vue.js - bu progressive JavaScript framework. Bu kursda siz Vue 3'ning barcha xususiyatlarini o'rganasiz.",
        students: 945,
        rating: 4.7,
        reviews: 6,
        duration: "18 soat 20 daqiqa",
        lessons: 72,
        modules: 9,
        price: "380,000 UZS",
        originalPrice: "450,000 UZS"
    },
    nextjs: {
        title: "Next.js",
        icon: "N",
        iconClass: "nextjs",
        description: "Next.js - bu React asosida qurilgan full-stack framework. Bu kursda siz Next.js 12, 13 va 14 versiyalarini o'rganasiz.",
        students: 7637,
        rating: 5.0,
        reviews: 27,
        duration: "28 soat 47 daqiqa",
        lessons: 74,
        modules: 11,
        price: "350,000 UZS",
        originalPrice: "450,000 UZS"
    }
};

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});

// Sidebar links active state
const sidebarLinks = document.querySelectorAll('.sidebar-link');
sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        sidebarLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            sidebar.classList.remove('active');
        }
    });
});

// Course card click handler
document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', function() {
        const courseId = this.getAttribute('data-course');
        const course = courseData[courseId];
        
        if (course) {
            showCourseModal(course);
        }
    });
});

// Show course modal
function showCourseModal(course) {
    const modal = document.getElementById('courseModal');
    const modalBody = document.getElementById('modalBody');
    
    let modulesHTML = '';
    if (course.modules_list) {
        modulesHTML = course.modules_list.map((module, index) => `
            <div class="module" data-module="${index}">
                <div class="module-header">
                    <h4>${module.title}</h4>
                    <div class="module-meta">
                        <span>${module.lessons} darslik</span>
                        <span><i class="fas fa-clock"></i> ${module.duration}</span>
                    </div>
                </div>
                <div class="lessons-list">
                    ${module.lessons_list.map(lesson => `
                        <div class="lesson-item">
                            <div class="lesson-title">
                                <i class="fas fa-play-circle"></i>
                                <span>${lesson.title}</span>
                            </div>
                            <span class="lesson-duration">${lesson.duration}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }
    
    modalBody.innerHTML = `
        <div class="course-detail">
            <div class="course-header">
                <div class="course-thumbnail" style="background: linear-gradient(135deg, #1e3a5f 0%, #2d5f7e 100%);">
                    <div class="course-icon ${course.iconClass}">${course.icon}</div>
                </div>
                <div class="course-main-info">
                    <h2>${course.title}</h2>
                    <p class="course-description">${course.description}</p>
                    <div class="course-highlights">
                        <div class="highlight-item">
                            <i class="fas fa-users"></i>
                            <span>${course.students} o'quvchi</span>
                        </div>
                        <div class="highlight-item">
                            <i class="fas fa-star"></i>
                            <span>${course.rating} (${course.reviews} sharh)</span>
                        </div>
                        <div class="highlight-item">
                            <i class="fas fa-clock"></i>
                            <span>${course.duration}</span>
                        </div>
                        <div class="highlight-item">
                            <i class="fas fa-video"></i>
                            <span>${course.lessons} darslar</span>
                        </div>
                    </div>
                </div>
            </div>
            
            ${modulesHTML ? `
                <div class="modules-section">
                    <h3>Kurs tarkibi</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 20px;">
                        ${course.modules} ta modul • ${course.lessons} ta darslar • Davomiyligi: ${course.duration}
                    </p>
                    ${modulesHTML}
                </div>
            ` : ''}
            
            <div class="enroll-section">
                <h3>Kurs narxi</h3>
                <div>
                    ${course.originalPrice !== course.price ? `<span class="original-price">${course.originalPrice}</span>` : ''}
                    <span class="current-price">Bepul ${course.price}</span>
                </div>
                <button class="enroll-btn">Kursni ko'rish →</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    
    // Add module click handlers
    document.querySelectorAll('.module-header').forEach(header => {
        header.addEventListener('click', function() {
            this.parentElement.classList.toggle('expanded');
        });
    });
}

// Close modal
document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('courseModal').classList.remove('active');
});

document.getElementById('courseModal').addEventListener('click', (e) => {
    if (e.target.id === 'courseModal') {
        document.getElementById('courseModal').classList.remove('active');
    }
});

// Login modal
document.getElementById('loginBtn').addEventListener('click', () => {
    document.getElementById('loginModal').classList.add('active');
});

document.getElementById('closeLoginModal').addEventListener('click', () => {
    document.getElementById('loginModal').classList.remove('active');
});

document.getElementById('loginModal').addEventListener('click', (e) => {
    if (e.target.id === 'loginModal') {
        document.getElementById('loginModal').classList.remove('active');
    }
});

// Project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        const projectTitle = card.querySelector('.project-title').textContent;
        alert(`${projectTitle} loyihasi tez orada qo'shiladi!`);
    });
});

// Code cards
document.querySelectorAll('.code-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.github-link')) {
            const codeTitle = card.querySelector('h3').textContent;
            alert(`${codeTitle} kod manbasi tez orada qo'shiladi!`);
        }
    });
});

// Add scroll animation for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.course-card, .project-card, .code-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const atomIcon = document.querySelector('.atom-icon');
    if (atomIcon) {
        atomIcon.style.transform = `rotate(${scrolled * 0.1}deg)`;
    }
});

// Prevent form default submission
document.querySelector('.login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login funksiyasi tez orada qo\'shiladi!');
});

// Blog cards
document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', () => {
        const blogTitle = card.querySelector('h3').textContent;
        alert(`${blogTitle} - Blog maqolasi tez orada qo'shiladi!`);
    });
});

// Resume builder
document.querySelector('.start-resume-btn')?.addEventListener('click', () => {
    alert('Resume Builder tez orada ishga tushadi! Professional rezyume yarating.');
});

// Code converter
const codeInput = document.getElementById('code-input');
const languageSelect = document.getElementById('language-select');
const themeSelect = document.getElementById('theme-select');
const bgTypeSelect = document.getElementById('bg-type-select');
const gradientSelect = document.getElementById('gradient-select');
const downloadBtn = document.getElementById('download-btn');
const codePreview = document.getElementById('code-preview');

const gradients = {
    'spring-warmth': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    'ocean-blue': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    'sunset': 'linear-gradient(135deg, #f97316 0%, #dc2626 100%)',
    'purple-haze': 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)'
};

if (gradientSelect) {
    gradientSelect.addEventListener('change', () => {
        const gradient = gradients[gradientSelect.value];
        if (codePreview) {
            codePreview.style.background = gradient;
        }
    });
}

if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        alert('Download funksiyasi tez orada qo\'shiladi! Kodingizni PNG formatda yuklab olishingiz mumkin.');
    });
}

// Dashboard navigation
document.querySelectorAll('.continue-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseName = btn.closest('.progress-course-card').querySelector('h4').textContent;
        if (btn.classList.contains('completed')) {
            alert(`${courseName} kursi tugallandi! Sertifikat tez orada qo'shiladi.`);
        } else {
            alert(`${courseName} kursini davom ettiring! Video darslar tez orada qo'shiladi.`);
        }
    });
});
