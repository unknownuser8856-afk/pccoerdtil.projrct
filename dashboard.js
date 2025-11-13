
// Dummy user data (replace with fetch from backend)
let user = {
    name: "Demo User",
    credits: 100,
    videos: 1,
    coursesTaught: 1,
    enrolled: 3
};
function updateDashboard() {
    document.getElementById('userCredits').innerText = user.credits;
    document.getElementById('dashCredits').innerText = user.credits;
    document.getElementById('dashVideos').innerText = user.videos;
    document.getElementById('dashCourses').innerText = user.coursesTaught;
    document.getElementById('dashEnrolled').innerText = user.enrolled;
    document.getElementById('userName').innerText = user.name;
}
updateDashboard();

// Courses dummy
const demoCourses = [
    {id:1,title:'Python for Beginners',category:'Programming',desc:'Intro to Python.',instructor:'Demo User',price:10,thumbnail:'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg'},
    {id:2,title:'Creative UI Design',category:'Design',desc:'Basics of UI.',instructor:'Jane Doe',price:7,thumbnail:'https://images.pexels.com/photos/1629216/pexels-photo-1629216.jpeg'},
    {id:3,title:'Start-up Marketing',category:'Business',desc:'Grow business online.',instructor:'John Smith',price:12,thumbnail:'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg'}
];
function displayCourses(courses) {
    let grid = document.getElementById('coursesGrid');
    grid.innerHTML = '';
    courses.forEach(course => {
        let el = document.createElement('div');
        el.className = 'course-card';
        el.innerHTML = `
        <img src="${course.thumbnail}" class="course-thumbnail" />
        <div class="course-details">
          <h3 class="course-title">${course.title}</h3>
          <div class="course-category">${course.category}</div>
          <div class="course-instructor">👤 ${course.instructor}</div>
          <div class="course-price">${course.price} credits</div>
          <button onclick="viewCourse(${course.id})" class="submit-btn" style="margin-top:7px;">View Course</button>
        </div>`;
        grid.appendChild(el);
    });
}
displayCourses(demoCourses);

function filterByCategory(cat) {
    displayCourses(demoCourses.filter(c=>c.category===cat));
}
function showUploadModal() {
    document.getElementById('uploadModal').style.display = 'block';
}
function closeUploadModal() {
    document.getElementById('uploadModal').style.display = 'none';
}
function showProfile() {alert('Profile feature - coming soon!');}
function showMyCourses() {alert('My Courses feature - coming soon!');}
function showDashboard() {alert('Dashboards/Stats - coming soon!');}
function logout() {window.location.href = 'index.html';}
// Course view
function viewCourse(id) {
    const course = demoCourses.find(c=>c.id===id);
    let detail = document.getElementById('courseDetail');
    detail.innerHTML = `
        <h2>${course.title}</h2>
        <div class="course-category">${course.category}</div>
        <div><strong>Instructor:</strong> ${course.instructor}</div>
        <div><strong>Description:</strong> ${course.desc}</div>
        <div style="margin-top:14px;">
          <video src="" controls style="width:100%;max-height:320px;background:#000;"></video>
        </div>
        <div class="course-price">${course.price} credits</div>
        <button class="submit-btn" style="margin-top:12px;">Enroll (dummy)</button>
    `;
    document.getElementById('courseModal').style.display = 'block';
}
function closeCourseModal() {
    document.getElementById('courseModal').style.display = 'none';
}
window.onclick = function(event) {
    if (event.target == document.getElementById('uploadModal')) closeUploadModal();
    if (event.target == document.getElementById('courseModal')) closeCourseModal();
}
