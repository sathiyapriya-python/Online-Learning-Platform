// ==== COURSE DATA ====
    const courses = [
      {id:1, title:"Python Full Stack Developer", instructor:"John Doe", price:"Paid", category:"Tech", level:"Beginner", rating:4, image:"Image/python.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
      {id:2, title:"UI/UX Design Basics", instructor:"Jane Smith", price:"Free", category:"Design", level:"Beginner", rating:5, image:"Image/design.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
      {id:3, title:"JavaScript Advanced", instructor:"Mark Lee", price:"Paid", category:"Tech", level:"Intermediate", rating:3, image:"Image/javascript.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4" },
      {id:4, title:"Java Full Stack Developer", instructor:"John Doe", price:"Paid", category:"Tech", level:"Beginner", rating:4, image:"Image/java.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
      {id:5, title:"Asp.Net Developer", instructor:"John Doe", price:"Paid", category:"Tech", level:"Beginner", rating:4, image:"Image/Asp.net.jpeg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
    ];

    const container = document.getElementById("courseContainer");

    // ==== RENDER COURSES ====
    function renderCourses(list) {
      container.innerHTML = "";
      list.forEach(course => {
        const card = document.createElement("div");
        card.classList.add("course-card");
        card.innerHTML = `
          <img src="${course.image}" alt="${course.title}">
          <div class="course-info">
            <h3>${course.title}</h3>
            <p>By ${course.instructor}</p>
            <p>Price: ${course.price}</p>
            <p class="stars">${"★".repeat(course.rating)}${"☆".repeat(5-course.rating)}</p>
            <div class="progress-bar"><div class="progress" style="width:${course.progress}%"></div></div>
            <button class="btn view-btn" onclick="viewCourse(${course.id})">View Course</button>
            <button class="btn cart-btn">Add to Cart</button><br><br>
            <button class="enroll-btn" onclick="enrollCourse(${course.id})">Enroll Now</button>
          </div>
        `;        
         
        container.appendChild(card);
        
      });
    }
     // Store course in localStorage and navigate
     function viewCourse(id) {
  const course = courses.find(c => c.id === id); // find full course object
  if (course) {
    localStorage.setItem("selectedCourse", JSON.stringify(course));
    window.location.href = "coursevideo.html";
  } else {
    console.error("Course not found!");
  }
}
//     function viewCourse(course) {
//   localStorage.setItem("selectedCourse", JSON.stringify(course));
//   window.location.href = "coursevideo.html";
// }
   
    

    // ==== ENROLL FUNCTION ====
    function enrollCourse(id) {
      const course = courses.find(c => c.id === id);
      let enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
      if(!enrolled.find(c => c.id === id)){
        enrolled.push(course);
        localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
        alert(course.title + " enrolled!");
      } else {
        alert("Already enrolled!");
      }
    }

    // ==== SEARCH FUNCTION ====
    document.getElementById("searchBar").addEventListener("input", e => {
      const val = e.target.value.toLowerCase();
      const filtered = courses.filter(c => c.title.toLowerCase().includes(val));
      renderCourses(filtered);
    });

    // ==== FILTER FUNCTION ====
    function applyFilters(){
      const cat = document.getElementById("categoryFilter").value;
      const lvl = document.getElementById("levelFilter").value;
      const price = document.getElementById("priceFilter").value;
      const filtered = courses.filter(c =>
        (cat==="all" || c.category===cat) &&
        (lvl==="all" || c.level===lvl) &&
        (price==="all" || c.price===price)
      );
      renderCourses(filtered);
    }
    document.querySelectorAll("select").forEach(sel => sel.addEventListener("change", applyFilters));

    // ==== DARK MODE TOGGLE ====
    const toggleBtn = document.getElementById("toggleBtn");

    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️ Light Mode";
      } else {
        toggleBtn.textContent = "🌙 Dark Mode";
      }
    });

    // ==== INITIAL RENDER ====
    renderCourses(courses);