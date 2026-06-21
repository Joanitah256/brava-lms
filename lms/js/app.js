document.addEventListener("DOMContentLoaded", function () {

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", function(e){

e.preventDefault();

const email = document.getElementById("email").value;

localStorage.setItem("studentEmail", email);

window.location.href = "dashboard.html";

});

}

});
const registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(e){

        e.preventDefault();

        const fullName =
            document.getElementById("fullName").value;

        const email =
            document.getElementById("regEmail").value;

        localStorage.setItem("studentName", fullName);
        localStorage.setItem("studentEmail", email);

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}
const welcomeStudent =
document.getElementById("welcomeStudent");

if(welcomeStudent){

    const studentName =
    localStorage.getItem("studentName");

    welcomeStudent.innerHTML =
    "Welcome, " + (studentName || "Student");

}
window.viewCourse = function(courseName){

    console.log("Opening:", courseName);

    localStorage.setItem("selectedCourse", courseName);

    window.location.href = "course-details.html";

};
const selectedCourse =
localStorage.getItem("selectedCourse");

if(document.getElementById("courseTitle")){

let courseData = {

"Data Analytics Fundamentals":{

image:"assets/images/data-analytics.jpg",

duration:"Duration: 6 Weeks",

description:
"Learn how to collect, clean, analyze and visualize data using modern analytics techniques.",

outcomes:[
"Data Cleaning",
"Excel Analysis",
"Data Visualization",
"Business Reporting"
]

},

"Digital Marketing":{

image:"assets/images/digital-marketing.jpg",

duration:"Duration: 4 Weeks",

description:
"Understand online marketing, branding, SEO and social media strategies.",

outcomes:[
"SEO Fundamentals",
"Social Media Marketing",
"Content Creation",
"Brand Awareness"
]

},

"Web Design Basics":{

image:"assets/images/web-design.jpg",

duration:"Duration: 5 Weeks",

description:
"Build responsive websites using HTML, CSS and modern design principles.",

outcomes:[
"HTML",
"CSS",
"Responsive Design",
"Website Deployment"
]

},

"Microsoft Excel Essentials":{

image:"assets/images/excel.jpg",

duration:"Duration: 3 Weeks",

description:
"Master spreadsheets, formulas, charts and dashboards.",

outcomes:[
"Excel Functions",
"Charts",
"Pivot Tables",
"Dashboards"
]

},

"Entrepreneurship Skills":{

image:"assets/images/entrepreneurship.jpg",

duration:"Duration: 4 Weeks",

description:
"Develop practical business and innovation skills for entrepreneurs.",

outcomes:[
"Business Planning",
"Marketing",
"Financial Management",
"Leadership"
]

},

"Graphic Design Basics":{

image:"assets/images/graphic-design.jpg",

duration:"Duration: 5 Weeks",

description:
"Create visual content using modern graphic design tools and techniques.",

outcomes:[
"Typography",
"Brand Design",
"Poster Design",
"Digital Graphics"
]

},
"AWS Cloud Basics":{
image:"assets/images/aws.jpg",
duration:"Duration: 6 Weeks",
description:"Learn cloud computing concepts and AWS core services.",
outcomes:[
"Cloud Computing Concepts",
"AWS Core Services (EC2, S3)",
"Storage and Databases",
"Security Basics",
"Networking Basics",
"Cloud Deployment Introduction"
]
},
"Introduction to AI Basics":{
image:"assets/images/ai.jpg",
duration:"Duration: 5 Weeks",
description:"Learn AI, Machine Learning and Neural Networks.",
outcomes:[
"What is AI and ML",
"Types of Machine Learning",
"Data for AI",
"Neural Networks Basics",
"AI Use Cases",
"Simple AI Models"
]
},
"Microsoft Azure Fundamentals":{
image:"assets/images/azure.jpg",
duration:"Duration: 6 Weeks",
description:"Learn Azure cloud services and architecture.",
outcomes:[
"Cloud Concepts",
"Azure Services Overview",
"Virtual Machines",
"Storage Solutions",
"Identity & Security",
"Basic Cloud Architecture"
]
},
"IT Support Fundamentals":{
image:"assets/images/it-support.jpg",
duration:"Duration: 4 Weeks",
description:"Build practical troubleshooting and support skills.",
outcomes:[
"Hardware Basics",
"Operating Systems",
"Networking Basics",
"Troubleshooting Techniques",
"Customer Support Skills",
"System Maintenance"
]
},
"Introduction to Cybersecurity":{
image:"assets/images/cybersecurity.jpg",
duration:"Duration: 5 Weeks",
description:"Learn cyber threats and protection techniques.",
outcomes:[
"Cyber Threats and Attacks",
"CIA Triad",
"Malware Types",
"Password Security",
"Network Security Basics",
"Ethical Hacking Introduction"
]
},
"CompTIA Security+ Basics":{
image:"assets/images/securityplus.jpg",
duration:"Duration: 6 Weeks",
description:"Understand security fundamentals and risk management.",
outcomes:[
"Risk Management",
"Cryptography Basics",
"Identity and Access Control",
"Network Security",
"Security Policies",
"Incident Response"
]
},
"UI/UX Design Fundamentals":{
image:"assets/images/uiux.jpg",
duration:"Duration: 5 Weeks",
description:"Design user-friendly digital products.",
outcomes:[
"User Research Basics",
"Wireframing",
"Prototyping",
"User Journey Mapping",
"Usability Testing",
"Design Principles"
]
},
"Figma for Beginners":{
image:"assets/images/figma.jpg",
duration:"Duration: 4 Weeks",
description:"Master Figma interface design and prototyping.",
outcomes:[
"Interface Overview",
"Frames and Layouts",
"Components and Styles",
"Prototyping Tools",
"Collaboration Features",
"Designing a Mobile App"
]
},
"Introduction to Python Programming":{
image:"assets/images/python.jpg",
duration:"Duration: 6 Weeks",
description:"Learn Python fundamentals and build mini projects.",
outcomes:[
"Python Syntax and Variables",
"Data Types",
"Conditions and Loops",
"Functions and Modules",
"File Handling Basics",
"Simple Mini Projects"
]
}

};

const course = courseData[selectedCourse];

if(course){

document.getElementById("courseTitle").innerText =
selectedCourse;

document.getElementById("courseImage").src =
course.image;

document.getElementById("courseDuration").innerText =
course.duration;

document.getElementById("courseDescription").innerText =
course.description;

let outcomesHTML = "";

course.outcomes.forEach(item => {

outcomesHTML += `<li>${item}</li>`;

});

document.getElementById("courseOutcomes").innerHTML =
outcomesHTML;

}

}
function enrollCourse(){

localStorage.setItem(
"enrolledCourse",
localStorage.getItem("selectedCourse")
);

alert("Enrollment Successful!");

window.location.href =
"learning.html";

}
const enrolledCourse =
localStorage.getItem("enrolledCourse");

if(document.getElementById("learningCourseTitle")){

document.getElementById("learningCourseTitle")
.innerText = enrolledCourse;

document.getElementById("courseHeading")
.innerText = enrolledCourse;

}
let progress = 20;

function markComplete(){

if(progress < 100){

progress += 20;

document.getElementById("progressBar")
.style.width = progress + "%";

document.getElementById("progressBar")
.innerText = progress + "%";

}

if(progress >= 100){

alert(
"Congratulations! You have completed this course."
);

}

}
function generateCertificate(){

if(progress < 100){

alert(
"Please complete all lessons before generating a certificate."
);

return;

}

window.location.href = "certificate.html";

}
if(document.getElementById("certStudentName")){

const studentName =
localStorage.getItem("studentName");

const courseName =
localStorage.getItem("enrolledCourse");

document.getElementById("certStudentName")
.innerText = studentName || "Student Name";

document.getElementById("certCourseName")
.innerText = courseName || "Course Name";

const today = new Date();

document.getElementById("certDate")
.innerText = today.toDateString();

document.getElementById("certId")
.innerText =
"ELC-" + Math.floor(Math.random() * 1000000);

}
function printCert(){
window.print();
}
const quizData = {

"Data Analytics Fundamentals":[
{
q:"What is data analysis?",
options:[
"Cleaning clothes",
"Examining data to find insights",
"Building websites",
"Playing games"
],
answer:1
},
{
q:"Which tool is commonly used in data analysis?",
options:[
"MS Paint",
"Excel",
"Notepad",
"Calculator"
],
answer:1
},
{
q:"What is a dataset?",
options:[
"A music file",
"A collection of data",
"A video",
"A computer virus"
],
answer:1
}
],

"Digital Marketing":[
{
q:"What does SEO stand for?",
options:[
"Search Engine Optimization",
"Simple Email Operation",
"Social Engagement Online",
"System Engine Output"
],
answer:0
},
{
q:"Which platform is used for ads?",
options:[
"Facebook",
"Paint",
"Calculator",
"WordPad"
],
answer:0
}
]

};
function startQuiz(){

window.location.href = "quiz.html";

}
let currentQuestion = 0;
let score = 0;

const enrolledCourseName =
localStorage.getItem("enrolledCourse");

if(document.getElementById("quizCourseTitle")){

document.getElementById("quizCourseTitle")
.innerText = enrolledCourseName + " Quiz";

loadQuestion();

}
function loadQuestion(){

const quizBox = document.getElementById("quizBox");

const questions = quizData[enrolledCourseName];

if(!questions) return;

const q = questions[currentQuestion];

quizBox.innerHTML = `
<h5>Question ${currentQuestion + 1}</h5>
<p class="fw-bold">${q.q}</p>

${q.options.map((opt, i)=>`
<div class="form-check">
<input class="form-check-input" type="radio" name="q">
<label class="form-check-label">
${opt}
</label>
</div>
`).join("")}
`;

}
function nextQuestion(){
if(currentQuestion < quizData[enrolledCourseName].length - 1){
currentQuestion++;
loadQuestion();
}
}

function prevQuestion(){
if(currentQuestion > 0){
currentQuestion--;
loadQuestion();
}
}
function submitQuiz(){

const questions = quizData[enrolledCourseName];

let selected = document.querySelectorAll("input[type=radio]:checked");

score = selected.length; // simple scoring for frontend demo

localStorage.setItem("quizScore", score);

if(score >= 2){
alert("Passed! You can now get your certificate.");
window.location.href = "certificate.html";
}else{
alert("Try again to improve your score.");
}

}
const quizScore =
localStorage.getItem("quizScore");

if(quizScore && quizScore >= 2){
console.log("Certificate unlocked");
}
const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit", function(e){

e.preventDefault();

alert("Message sent successfully! We will respond shortly.");

contactForm.reset();

});

}
window.addEventListener("scroll", function(){

const nav = document.querySelector(".glass-navbar");

if(window.scrollY > 50){
    nav.style.background = "rgba(37, 99, 235, 0.95)";
}else{
    nav.style.background = "rgba(37, 99, 235, 0.85)";
}

});
const courses = [
{
title: "AWS Cloud Basics",
desc: "Learn cloud computing fundamentals and AWS core services.",
duration: "6 Weeks",
level: "Beginner",
modules: [
"Cloud computing concepts",
"AWS core services (EC2, S3)",
"Storage and databases",
"Security basics",
"Networking basics",
"Cloud deployment intro"
]
},

{
title: "Introduction to AI Basics",
desc: "Understand AI, ML, and how intelligent systems work.",
duration: "5 Weeks",
level: "Beginner",
modules: [
"What is AI and ML",
"Types of machine learning",
"Data for AI",
"Neural networks basics",
"AI use cases",
"Simple AI models"
]
},

{
title: "Microsoft Azure Fundamentals",
desc: "Learn Microsoft Azure cloud services and architecture.",
duration: "6 Weeks",
level: "Beginner",
modules: [
"Cloud concepts",
"Azure services overview",
"Virtual machines",
"Storage solutions",
"Identity & security",
"Basic cloud architecture"
]
},

{
title: "IT Support Fundamentals",
desc: "Build essential IT support and troubleshooting skills.",
duration: "4 Weeks",
level: "Beginner",
modules: [
"Hardware basics",
"Operating systems",
"Networking basics",
"Troubleshooting techniques",
"Customer support skills",
"System maintenance"
]
},

{
title: "Introduction to Cybersecurity",
desc: "Learn how to protect systems from cyber threats.",
duration: "5 Weeks",
level: "Beginner",
modules: [
"Cyber threats and attacks",
"Security principles (CIA triad)",
"Malware types",
"Password security",
"Network security basics",
"Ethical hacking intro"
]
},

{
title: "CompTIA Security+ Basics",
desc: "Understand security fundamentals and risk management.",
duration: "6 Weeks",
level: "Intermediate",
modules: [
"Risk management",
"Cryptography basics",
"Identity and access control",
"Network security",
"Security policies",
"Incident response"
]
},

{
title: "UI/UX Design Fundamentals",
desc: "Learn how to design user-friendly digital products.",
duration: "5 Weeks",
level: "Beginner",
modules: [
"User research basics",
"Wireframing",
"Prototyping",
"User journey mapping",
"Usability testing",
"Design principles"
]
},

{
title: "Figma for Beginners",
desc: "Master UI design using Figma tools and workflows.",
duration: "4 Weeks",
level: "Beginner",
modules: [
"Interface overview",
"Frames and layouts",
"Components and styles",
"Prototyping tools",
"Collaboration features",
"Designing a mobile app"
]
},

{
title: "Introduction to Python Programming",
desc: "Learn Python from basics to simple projects.",
duration: "6 Weeks",
level: "Beginner",
modules: [
"Python syntax and variables",
"Data types (strings, lists, dictionaries)",
"Conditions and loops",
"Functions and modules",
"File handling basics",
"Simple mini-projects"
]
}
];
function renderCourses(){

const container = document.getElementById("courseList");

if(!container) return;

container.innerHTML = courses.map((course, index)=>`

<div class="col-12 col-sm-6 col-lg-4">

<div class="card h-100 p-3">

<h5 class="fw-bold">${course.title}</h5>

<p class="text-muted">${course.desc}</p>

<div class="d-flex justify-content-between mb-3">
<span class="badge bg-primary">${course.duration}</span>
<span class="badge bg-secondary">${course.level}</span>
</div>

<button class="btn btn-primary w-100"
onclick="viewCourse('${course.title}')">
Learn More
</button>

</div>

</div>

`).join("");
}

renderCourses();
