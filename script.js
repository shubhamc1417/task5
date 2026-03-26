const courses = [
    { id: 1, title: "Machine Learning Foundations", provider: "Stanford University", category: "AI & ML", img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Deep Learning Specialization", provider: "DeepLearning.AI", category: "Neural Networks", img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Generative AI with LLMs", provider: "AWS", category: "LLMs", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Data Science Complete Bootcamp", provider: "Tech Academy", category: "Data Science", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "Computer Vision Basics", provider: "Google Cloud", category: "Vision AI", img: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "Python for Data Analysis", provider: "IBM", category: "Programming", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80" }
];

const courseGrid = document.getElementById('courseGrid');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');

function renderCourses(courseArray) {
    courseGrid.innerHTML = '';
    
    if (courseArray.length === 0) {
        courseGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2rem;">No courses found matching your criteria.</p>';
        return;
    }

    courseArray.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <img src="${course.img}" alt="${course.title}" class="course-img" loading="lazy">
            <div class="course-content">
                <span class="course-tag">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-provider">${course.provider}</p>
                <a href="#" class="course-link">View Course Details</a>
            </div>
        `;
        courseGrid.appendChild(card);
    });
}

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = courses.filter(course =>
        course.title.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term) ||
        course.provider.toLowerCase().includes(term)
    );
    renderCourses(filtered);
});

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = 'Dark Mode';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = 'Light Mode';
    }
});

renderCourses(courses);