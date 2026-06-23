/* ============================================
   暨阳学院大学生网络安全宣传网站 - 全局脚本
   ============================================ */

'use strict';

// === DOM Ready ===
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initBackToTop();
    initHeaderScroll();
    initCounterAnimation();
    initAccordions();
    initTabs();
    initChecklist();
    initQuiz();
    initContactForm();
    initParticles();
    initSmoothScroll();
    initModal();
});

// === Mobile Navigation ===
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (!menuToggle || !nav) return;

    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a nav link (mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking overlay
    document.addEventListener('click', function(e) {
        if (nav.classList.contains('active') &&
            !nav.contains(e.target) &&
            !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Highlight current page in nav
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage ||
            (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// === Header Scroll Effect ===
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// === Back to Top ===
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// === Counter Animation ===
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter[data-target]');

    if (counters.length === 0) return;

    const animateCounter = function(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        const update = function(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            counter.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(update);
    };

    // Use IntersectionObserver
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// === Accordion ===
function initAccordions() {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (!header) return;

        header.addEventListener('click', function() {
            const isActive = item.classList.contains('active');

            // Close all
            accordionItems.forEach(i => i.classList.remove('active'));

            // Open clicked (if wasn't already active)
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// === Tabs ===
function initTabs() {
    const tabContainers = document.querySelectorAll('.tabs-nav');

    tabContainers.forEach(tabNav => {
        const buttons = tabNav.querySelectorAll('.tab-btn');
        const parent = tabNav.parentElement;
        const panels = parent.querySelectorAll('.tab-panel');

        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetId = btn.getAttribute('data-tab');

                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                panels.forEach(p => p.classList.remove('active'));
                const target = parent.querySelector('#' + targetId);
                if (target) {
                    target.classList.add('active');
                }
            });
        });
    });
}

// === Checklist Interaction ===
function initChecklist() {
    const checklistItems = document.querySelectorAll('.checklist-item');

    checklistItems.forEach(item => {
        item.addEventListener('click', function() {
            item.classList.toggle('checked');
            updateChecklistProgress();
        });
    });
}

function updateChecklistProgress() {
    const total = document.querySelectorAll('.checklist-item').length;
    const checked = document.querySelectorAll('.checklist-item.checked').length;
    const progressBar = document.querySelector('.checklist-progress-bar');
    const progressText = document.querySelector('.checklist-progress-text');

    if (progressBar) {
        const percent = total > 0 ? Math.round((checked / total) * 100) : 0;
        progressBar.style.width = percent + '%';
    }
    if (progressText) {
        progressText.textContent = checked + ' / ' + total + ' 已完成';
    }
}

// === Quiz System ===
function initQuiz() {
    const quizContainer = document.querySelector('.quiz-container');
    if (!quizContainer) return;

    const quizData = [
        {
            question: '当你收到一条来自"辅导员"的短信，要求你点击链接填写个人信息表，你应该？',
            options: [
                'A. 立即点击链接填写',
                'B. 先与辅导员本人电话核实',
                'C. 转发给同学让他们也填写',
                'D. 回复短信询问详情'
            ],
            correct: 1
        },
        {
            question: '以下哪种密码最安全？',
            options: [
                'A. 123456789',
                'B. password2024',
                'C. JY@2024!Safe#Net',
                'D. 自己的生日日期'
            ],
            correct: 2
        },
        {
            question: '在图书馆连接公共WiFi时，以下哪个做法是正确的？',
            options: [
                'A. 直接连接并使用网上银行',
                'B. 连接后随意下载未知来源的文件',
                'C. 使用VPN加密通信，不进行敏感操作',
                'D. 共享WiFi密码给陌生人'
            ],
            correct: 2
        },
        {
            question: '朋友圈有人发布"扫码免费领红包"的信息，你应该？',
            options: [
                'A. 立即扫码领取',
                'B. 确认发布者身份后扫码',
                'C. 不轻易扫描不明来源的二维码',
                'D. 分享给更多好友一起领'
            ],
            correct: 2
        },
        {
            question: '收到一封邮件说你的学生邮箱即将被注销，需要点击链接验证，你应该？',
            options: [
                'A. 立即点击链接验证',
                'B. 检查发件人邮箱地址是否来自学校官方域名',
                'C. 直接回复邮件提供个人信息',
                'D. 忽略不管'
            ],
            correct: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionEl = quizContainer.querySelector('.quiz-question');
    const optionsEl = quizContainer.querySelector('.quiz-options');
    const nextBtn = quizContainer.querySelector('.quiz-next-btn');
    const progressBar = quizContainer.querySelector('.quiz-progress-bar');
    const scoreEl = quizContainer.querySelector('.quiz-score');

    function loadQuestion(index) {
        if (index >= quizData.length) {
            showResult();
            return;
        }

        answered = false;
        const q = quizData[index];
        questionEl.textContent = '📝 ' + q.question;
        optionsEl.innerHTML = '';

        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.innerHTML = '<span class="quiz-option-letter">' +
                String.fromCharCode(65 + i) + '</span>' + opt.substring(3);
            btn.addEventListener('click', function() { selectAnswer(i); });
            optionsEl.appendChild(btn);
        });

        progressBar.style.width = ((index) / quizData.length * 100) + '%';
        nextBtn.disabled = true;
        nextBtn.textContent = '请先选择答案';
        if (scoreEl) scoreEl.textContent = '得分: ' + score;
    }

    function selectAnswer(index) {
        if (answered) return;
        answered = true;

        const q = quizData[currentQuestion];
        const optionBtns = optionsEl.querySelectorAll('.quiz-option');

        optionBtns.forEach((btn, i) => {
            btn.style.pointerEvents = 'none';
            if (i === q.correct) {
                btn.classList.add('correct');
            } else if (i === index && i !== q.correct) {
                btn.classList.add('wrong');
            }
        });

        if (index === q.correct) {
            score += 20;
        }

        nextBtn.disabled = false;
        nextBtn.textContent = '下一题 →';
        if (scoreEl) scoreEl.textContent = '得分: ' + score;
    }

    function showResult() {
        progressBar.style.width = '100%';

        let emoji, grade, advice;
        if (score >= 80) {
            emoji = '🏆';
            grade = '网络安全达人！';
            advice = '你的网络安全意识非常强，能够有效识别各类网络风险。请继续保持，并帮助身边的同学提高安全意识！';
        } else if (score >= 60) {
            emoji = '👍';
            grade = '安全意识良好';
            advice = '你具备基本的网络安全知识，但仍有提升空间。建议多关注网络安全资讯，增强防范能力。';
        } else if (score >= 40) {
            emoji = '⚠️';
            grade = '需要加强安全意识';
            advice = '你对网络安全的了解还不够深入，容易成为网络诈骗的目标。建议认真学习本网站的安全知识。';
        } else {
            emoji = '🆘';
            grade = '安全风险较高！';
            advice = '你的网络安全知识严重不足，急需系统学习。请仔细阅读本网站的所有安全提示和案例警示！';
        }

        quizContainer.innerHTML = `
            <div class="quiz-result">
                <span class="quiz-result-emoji">${emoji}</span>
                <h3>${grade}</h3>
                <p style="font-size:1.2rem;margin:12px 0;">最终得分：<strong style="color:var(--primary);">${score}分</strong></p>
                <p>${advice}</p>
                <button class="btn btn-primary" onclick="location.reload()" style="margin-top:16px;">
                    🔄 重新测试
                </button>
            </div>
        `;
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (!answered) return;
            currentQuestion++;
            loadQuestion(currentQuestion);
        });
    }

    // Start
    loadQuestion(0);
}

// === Contact Form Validation ===
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let valid = true;

        // Validate name
        const nameGroup = form.querySelector('.form-group.name');
        const nameInput = form.querySelector('#contact-name');
        if (nameInput && nameInput.value.trim() === '') {
            showFormError(nameGroup, '请输入您的姓名');
            valid = false;
        } else {
            clearFormError(nameGroup);
        }

        // Validate email
        const emailGroup = form.querySelector('.form-group.email');
        const emailInput = form.querySelector('#contact-email');
        if (emailInput) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                showFormError(emailGroup, '请输入邮箱地址');
                valid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showFormError(emailGroup, '请输入有效的邮箱地址');
                valid = false;
            } else {
                clearFormError(emailGroup);
            }
        }

        // Validate message
        const msgGroup = form.querySelector('.form-group.message');
        const msgInput = form.querySelector('#contact-message');
        if (msgInput && msgInput.value.trim() === '') {
            showFormError(msgGroup, '请输入留言内容');
            valid = false;
        } else if (msgInput && msgInput.value.trim().length < 10) {
            showFormError(msgGroup, '留言内容至少10个字符');
            valid = false;
        } else {
            clearFormError(msgGroup);
        }

        if (valid) {
            showToast('提交成功！感谢您的留言。', 'success');
            form.reset();

            // Show success message
            const successEl = form.querySelector('.form-success');
            if (successEl) {
                successEl.style.display = 'block';
                setTimeout(function() {
                    successEl.style.display = 'none';
                }, 5000);
            }
        }
    });

    // Real-time validation clear
    form.querySelectorAll('.form-input, .form-textarea').forEach(input => {
        input.addEventListener('input', function() {
            const group = input.closest('.form-group');
            clearFormError(group);
        });
    });
}

function showFormError(group, message) {
    if (!group) return;
    group.classList.add('error');
    const errorEl = group.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
}

function clearFormError(group) {
    if (!group) return;
    group.classList.remove('error');
}

// === Toast Notifications ===
function showToast(message, type) {
    // Remove existing toasts
    const existingContainer = document.querySelector('.toast-container');
    if (!existingContainer) {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const container = document.querySelector('.toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast toast-' + (type || 'info');
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = '0.3s ease';
        setTimeout(function() {
            toast.remove();
            if (container.children.length === 0) {
                container.remove();
            }
        }, 300);
    }, 3000);
}

// === Hero Particles ===
function initParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = (Math.random() * 50 + 50) + '%';
        particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// === Smooth Scroll for Anchor Links ===
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header')?.offsetHeight || 68;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// === Modal ===
function initModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    if (!modalOverlay) return;

    // Open modal buttons
    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = btn.getAttribute('data-modal');
            const modal = document.querySelector(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close buttons
    document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
        el.addEventListener('click', function(e) {
            if (e.target === el || el.classList.contains('modal-close')) {
                const overlay = el.closest('.modal-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });

    // Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(overlay => {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });
}

// === Newsletter Signup (Demo) ===
function subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
        showToast('请输入有效的邮箱地址', 'error');
        return;
    }
    showToast('订阅成功！我们会定期发送安全资讯。', 'success');
}

// Expose to global scope
window.showToast = showToast;
