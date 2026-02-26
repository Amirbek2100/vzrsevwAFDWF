// Sahifa yuklanganda dashboard ma'lumotlarini yuklash
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('dashboard.html')) {
        loadDashboardData();
    }
});

// Dashboard ma'lumotlarini yuklash
function loadDashboardData() {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Foydalanuvchi ma'lumotlarini ko'rsatish
    document.getElementById('userName').textContent = user.name || 'Foydalanuvchi';
    document.getElementById('userEmail').textContent = user.email || '';

    // Xush kelibsiz xabari
    const welcomeName = document.getElementById('welcomeName');
    if (welcomeName) {
        welcomeName.textContent = user.name?.split(' ')[0] || 'Foydalanuvchi';
    }

    // A'zo bo'lgan sana
    const memberSince = document.getElementById('memberSince');
    if (memberSince && user.createdAt) {
        const date = new Date(user.createdAt);
        memberSince.textContent = `A'zo: ${date.toLocaleDateString('uz-UZ')}`;
    }

    // Statistika
    const enrolledCourses = user.enrolledCourses || [];
    const certificates = user.certificates || [];
    const completedCount = certificates.length;
    const inProgressCount = enrolledCourses.length - completedCount;

    document.getElementById('enrolledCount').textContent = enrolledCourses.length;
    document.getElementById('completedCount').textContent = completedCount;
    document.getElementById('inProgressCount').textContent = inProgressCount;
    document.getElementById('certificateCount').textContent = certificates.length;

    // Davom ettirilayotgan kursni ko'rsatish
    const currentCourseContainer = document.getElementById('currentCourseContainer');
    if (currentCourseContainer && enrolledCourses.length > 0) {
        const currentCourse = enrolledCourses[0];
        const progress = user.progress?.[currentCourse] || 0;

        currentCourseContainer.innerHTML = `
            <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <h6 class="fw-bold">${currentCourse}</h6>
                    <p class="text-secondary small">Davom ettirish</p>
                </div>
                <span class="badge bg-primary">${progress}%</span>
            </div>
            <div class="progress mb-3">
                <div class="progress-bar" style="width: ${progress}%"></div>
            </div>
            <button class="btn btn-primary" onclick="continueLearning()">
                <i class="fas fa-play me-2"></i>Davom ettirish
            </button>
        `;
    }

    // Yozilgan kurslarni ko'rsatish
    const enrolledContainer = document.getElementById('enrolledCoursesContainer');
    if (enrolledContainer) {
        if (enrolledCourses.length > 0) {
            let html = '<div class="row">';

            enrolledCourses.forEach(course => {
                const progress = user.progress?.[course] || 0;
                const isCompleted = user.certificates?.includes(course);

                html += `
                    <div class="col-md-6 mb-3">
                        <div class="progress-card">
                            <div class="d-flex justify-content-between mb-3">
                                <h6 class="fw-bold">${course}</h6>
                                <span class="badge bg-${isCompleted ? 'success' : 'primary'}">${progress}%</span>
                            </div>
                            <div class="progress mb-3">
                                <div class="progress-bar" style="width: ${progress}%"></div>
                            </div>
                            <button class="btn btn-sm btn-outline-primary w-100" onclick="continueCourse('${course}')">
                                ${isCompleted ? 'Qayta ko\'rish' : 'Davom ettirish'}
                            </button>
                        </div>
                    </div>
                `;
            });

            html += '</div>';
            enrolledContainer.innerHTML = html;
        } else {
            enrolledContainer.innerHTML = `
                <div class="col-12 text-center py-4">
                    <p class="text-secondary">Siz hali hech qanday kursga yozilmagansiz</p>
                    <a href="courses.html" class="btn btn-outline-primary">Kurslarni ko'rish</a>
                </div>
            `;
        }
    }

    // Sertifikatlarni ko'rsatish
    const certificatesContainer = document.getElementById('certificatesContainer');
    if (certificatesContainer) {
        if (certificates.length > 0) {
            let html = '<div class="row">';

            certificates.forEach(cert => {
                html += `
                    <div class="col-md-6 mb-3">
                        <div class="certificate-card">
                            <h6 class="fw-bold">${cert}</h6>
                            <p class="small mb-0">${user.name}</p>
                            <small class="text-secondary">ID: PROF-${user.id}</small>
                        </div>
                    </div>
                `;
            });

            html += '</div>';
            certificatesContainer.innerHTML = html;
        } else {
            certificatesContainer.innerHTML = '<p class="text-secondary">Hali hech qanday sertifikat yo\'q</p>';
        }
    }
}

// Kursga yozilish
function enrollCourse(courseId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        showAlert('Avval tizimga kiring!', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }

    const courseNames = {
        'html': 'HTML5 Masterclass',
        'css': 'CSS3 Advanced',
        'bootstrap': 'Bootstrap 5',
        'javascript': 'JavaScript ES6+',
        'react': 'React with JSX'
    };

    const courseName = courseNames[courseId];

    if (!user.enrolledCourses.includes(courseName)) {
        user.enrolledCourses.push(courseName);
        user.progress = user.progress || {};
        user.progress[courseName] = 0;

        localStorage.setItem('currentUser', JSON.stringify(user));

        // Users listini yangilash
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('users', JSON.stringify(users));
        }

        showAlert(`"${courseName}" kursiga yozildingiz!`, 'success');

        setTimeout(() => {
            window.location.href = `course-player.html?course=${courseId}`;
        }, 1500);
    } else {
        showAlert('Siz allaqachon bu kursga yozilgansiz!', 'info');
        window.location.href = `course-player.html?course=${courseId}`;
    }
}

// Kursni davom ettirish
function continueLearning() {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user || !user.enrolledCourses || user.enrolledCourses.length === 0) {
        showAlert('Avval kursga yoziling!', 'warning');
        window.location.href = 'courses.html';
        return;
    }

    // Birinchi kursni davom ettirish
    const firstCourse = user.enrolledCourses[0];
    const courseId = getCourseId(firstCourse);

    if (courseId) {
        window.location.href = `course-player.html?course=${courseId}`;
    } else {
        window.location.href = 'courses.html';
    }
}

// Kurs nomidan ID olish
function getCourseId(courseName) {
    const courseMap = {
        'HTML5 Masterclass': 'html',
        'CSS3 Advanced': 'css',
        'Bootstrap 5': 'bootstrap',
        'JavaScript ES6+': 'javascript',
        'React with JSX': 'react'
    };

    return courseMap[courseName] || null;
}

// Kursni davom ettirish
function continueCourse(courseName) {
    const courseId = getCourseId(courseName);
    if (courseId) {
        window.location.href = `course-player.html?course=${courseId}`;
    }
}

// Course player da darsni yuklash
function loadLesson(lessonNumber) {
    // Active classni yangilash
    document.querySelectorAll('.lesson-item').forEach(item => {
        item.classList.remove('active');
    });

    event.currentTarget.classList.add('active');

    // Dars sarlavhasini yangilash
    const lessonTitle = document.getElementById('lessonTitle');
    if (lessonTitle) {
        lessonTitle.textContent = `${lessonNumber}-dars: Dars nomi`;
    }

    // Progressni yangilash
    const totalLessons = document.querySelectorAll('.lesson-item').length;
    const progress = (lessonNumber / totalLessons) * 100;

    const progressBar = document.getElementById('lessonProgress');
    const progressText = document.getElementById('progressText');

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (progressText) {
        progressText.textContent = `${lessonNumber}/${totalLessons} dars (${Math.round(progress)}%)`;
    }
}

// Darsni tugatish
function markComplete() {
    const activeLesson = document.querySelector('.lesson-item.active');

    if (activeLesson) {
        activeLesson.classList.add('completed');

        // Tugatilgan darslar sonini hisoblash
        const completedLessons = document.querySelectorAll('.lesson-item.completed').length;
        const totalLessons = document.querySelectorAll('.lesson-item').length;
        const progress = (completedLessons / totalLessons) * 100;

        const progressBar = document.getElementById('lessonProgress');
        const progressText = document.getElementById('progressText');

        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }

        if (progressText) {
            progressText.textContent = `${completedLessons}/${totalLessons} dars (${Math.round(progress)}%)`;
        }

        showAlert('Dars tugatildi!', 'success');

        // Agar barcha darslar tugatilgan bo'lsa
        if (completedLessons === totalLessons) {
            setTimeout(() => {
                if (confirm('Tabriklaymiz! Kurs tugatildi. Sertifikat olasizmi?')) {
                    generateCertificate();
                }
            }, 500);
        }
    }
}

// Sertifikat yaratish
function generateCertificate() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;

    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course');

    const courseNames = {
        'html': 'HTML5 Masterclass',
        'css': 'CSS3 Advanced',
        'bootstrap': 'Bootstrap 5',
        'javascript': 'JavaScript ES6+',
        'react': 'React with JSX'
    };

    const courseName = courseNames[courseId] || 'Frontend Course';

    if (!user.certificates) {
        user.certificates = [];
    }

    if (!user.certificates.includes(courseName)) {
        user.certificates.push(courseName);

        localStorage.setItem('currentUser', JSON.stringify(user));

        // Users listini yangilash
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('users', JSON.stringify(users));
        }

        showAlert(`🎉 Tabriklaymiz! "${courseName}" kursi uchun sertifikat oldingiz!`, 'success');
    }
}
