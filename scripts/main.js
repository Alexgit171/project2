// Основной скрипт для всех страниц
document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }
    
    // Страница проектов
    if (window.location.pathname.includes('projects.html')) {
        initProjectsPage();
    }
    
    // Страница дневника
    if (window.location.pathname.includes('diary.html')) {
        initDiaryPage();
    }
    
    // Страница контактов
    if (window.location.pathname.includes('contacts.html')) {
        initContactsPage();
    }
    
    // Анимация прогресс-баров
    const progressBars = document.querySelectorAll('.skill-progress, .course-progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
});

// Функции для страницы проектов
function initProjectsPage() {
    // Фильтрация проектов
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            projectItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Данные для модального окна (теперь без ссылок)
    const projectsData = {
        'Личный сайт': {
            tech: 'HTML, CSS',
            description: 'Полностью адаптивный сайт с использованием современных технологий верстки. Включает семантическую разметку, CSS Grid, Flexbox и адаптивный дизайн.'
        },
        'Todo-приложение': {
            tech: 'JavaScript',
            description: 'Интерактивное приложение для управления задачами с использованием Local Storage. Реализованы функции добавления, удаления, редактирования и фильтрации задач.'
        },
        'Интернет-магазин': {
            tech: 'React',
            description: 'Прототип интернет-магазина с корзиной товаров, системой фильтрации и поиска. Использованы React Hooks, React Router и Context API для управления состоянием.'
        },
        'Портфолио': {
            tech: 'Bootstrap',
            description: 'Адаптивное портфолио с использованием фреймворка Bootstrap 5. Включает систему сеток, компоненты навигации и модальные окна.'
        }
    };
    
    // Модальное окно
    const modal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    
    // Открытие модального окна
    projectItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const data = projectsData[title];
            
            if (data && modal) {
                document.getElementById('modalTitle').textContent = title;
                document.getElementById('modalTech').textContent = data.tech;
                document.getElementById('modalDescription').textContent = data.description;
                
                modal.style.display = 'flex';
            }
        });
    });
    
    // Закрытие модального окна
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// Функции для страницы дневника
function initDiaryPage() {
    const addBtn = document.getElementById('addEntryBtn');
    const form = document.getElementById('addEntryForm');
    const cancelBtn = document.getElementById('cancelEntryBtn');
    const diaryForm = document.getElementById('diaryForm');
    const timeline = document.querySelector('.timeline');
    
    if (!addBtn || !form) return;
    
    addBtn.addEventListener('click', function() {
        form.style.display = 'block';
        addBtn.style.display = 'none';
    });
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            form.style.display = 'none';
            addBtn.style.display = 'block';
            if (diaryForm) diaryForm.reset();
        });
    }
    
    if (diaryForm) {
        diaryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const date = document.getElementById('entryDate').value;
            const title = document.getElementById('entryTitle').value;
            const desc = document.getElementById('entryDescription').value;
            const status = document.getElementById('entryStatus').value;
            
            // Форматирование даты
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'short'
            });
            
            // Создание новой записи
            const newItem = document.createElement('div');
            newItem.className = `timeline-item ${status}`;
            
            newItem.innerHTML = `
                <div class="timeline-date">${formattedDate}</div>
                <div class="timeline-content">
                    <h3>${title}</h3>
                    <p>${desc}</p>
                </div>
                <div class="timeline-status">
                    <i class="fas fa-${status === 'completed' ? 'check-circle' : 'spinner'}"></i>
                </div>
            `;
            
            if (timeline) {
                timeline.prepend(newItem);
            }
            
            // Сброс и скрытие формы
            diaryForm.reset();
            form.style.display = 'none';
            addBtn.style.display = 'block';
            
            alert('Запись добавлена!');
        });
    }
}

// Функции для страницы контактов
function initContactsPage() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('formMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Простая валидация
        if (!nameInput.value.trim()) {
            isValid = false;
            showError(nameInput, 'Введите имя');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            isValid = false;
            showError(emailInput, 'Введите корректный email');
        }
        
        if (!messageInput.value.trim() || messageInput.value.length < 10) {
            isValid = false;
            showError(messageInput, 'Сообщение должно содержать минимум 10 символов');
        }
        
        if (isValid) {
            if (formMessage) {
                formMessage.textContent = 'Отправка...';
                formMessage.className = 'form-message sending';
            }
            
            // Имитация отправки
            setTimeout(() => {
                if (formMessage) {
                    formMessage.textContent = 'Сообщение отправлено!';
                    formMessage.className = 'form-message success';
                }
                
                form.reset();
                
                setTimeout(() => {
                    if (formMessage) {
                        formMessage.textContent = '';
                        formMessage.className = 'form-message';
                    }
                }, 3000);
            }, 1000);
        } else {
            if (formMessage) {
                formMessage.textContent = 'Исправьте ошибки в форме';
                formMessage.className = 'form-message error';
            }
        }
    });
    
    // Очистка ошибок при вводе
    [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
            input.addEventListener('input', function() {
                clearError(this);
            });
        }
    });
    
    function showError(input, message) {
        input.classList.add('error');
        const errorDiv = input.parentElement.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.textContent = message;
        }
    }
    
    function clearError(input) {
        input.classList.remove('error');
        const errorDiv = input.parentElement.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.textContent = '';
        }
    }
}