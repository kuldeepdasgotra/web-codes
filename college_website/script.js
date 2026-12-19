// script.js
// This file is used on all the pages of the website.
// Each part first checks if the element is present on the page.


// ---------------- 1. DARK MODE (saved in localStorage) ----------------

const darkBtn = document.getElementById("darkBtn");

// check if the user selected dark mode last time
if (localStorage.getItem("mode") == "dark") {
    document.body.classList.add("dark-mode");
    if (darkBtn != null) {
        darkBtn.textContent = "Light Mode";
    }
}

// this function runs when the button is clicked
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("mode", "dark");
        darkBtn.textContent = "Light Mode";
    } else {
        localStorage.setItem("mode", "light");
        darkBtn.textContent = "Dark Mode";
    }
}

if (darkBtn != null) {
    darkBtn.addEventListener("click", toggleDarkMode);
}


// ---------------- 2. MOBILE MENU ----------------

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn != null) {
    menuBtn.addEventListener("click", function () {
        // "show" class makes the menu visible (see style.css)
        navLinks.classList.toggle("show");
    });
}


// ---------------- 3. BACK TO TOP BUTTON ----------------

const topBtn = document.getElementById("topBtn");

if (topBtn != null) {
    // show the button only after the page is scrolled down
    window.addEventListener("scroll", function () {
        if (window.scrollY > 200) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });
}


// ---------------- 4. DATE AND TIME (home page) ----------------

const dateTime = document.getElementById("dateTime");

function showDateTime() {
    const now = new Date();
    dateTime.textContent = now.toDateString() + " | " + now.toLocaleTimeString();
}

if (dateTime != null) {
    showDateTime();
    setInterval(showDateTime, 1000);   
}


// ---------------- 5. SHOW / HIDE MORE INFO (home page) ----------------

const infoBtn = document.getElementById("infoBtn");
const moreInfo = document.getElementById("moreInfo");

if (infoBtn != null) {
    infoBtn.addEventListener("click", function () {
        if (moreInfo.style.display == "block") {
            moreInfo.style.display = "none";
            infoBtn.textContent = "Show More Info";
        } else {
            moreInfo.style.display = "block";
            infoBtn.textContent = "Hide Info";
        }
    });
}


// ---------------- 6. SEARCH STUDENTS (students page) ----------------

const searchBox = document.getElementById("searchBox");

if (searchBox != null) {
    searchBox.addEventListener("keyup", function () {
        const text = searchBox.value.toLowerCase();
        const rows = document.getElementById("studentTable").getElementsByTagName("tr");

        // start from 1 because row 0 is the heading row
        for (let i = 1; i < rows.length; i++) {
            const cells = rows[i].getElementsByTagName("td");
            const studentName = cells[0].textContent.toLowerCase();

            if (studentName.indexOf(text) > -1) {
                rows[i].style.display = "";
            } else {
                rows[i].style.display = "none";
            }
        }
    });
}


// ---------------- 7. FACULTY CARD HOVER (faculty page) ----------------

const facultyCards = document.querySelectorAll(".faculty-card");

for (let i = 0; i < facultyCards.length; i++) {

    facultyCards[i].addEventListener("mouseover", function () {
        this.classList.add("highlight");
    });

    facultyCards[i].addEventListener("mouseout", function () {
        this.classList.remove("highlight");
    });
}


// ---------------- 8. PHOTO GALLERY (gallery page) ----------------

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const bigImage = document.getElementById("bigImage");


for (let i = 0; i < galleryImages.length; i++) {
    galleryImages[i].addEventListener("click", function () {
        bigImage.src = this.src;
        lightbox.style.display = "flex";
    });
}


if (lightbox != null) {
    lightbox.addEventListener("click", function () {
        lightbox.style.display = "none";
    });
}


// ---------------- 9. LOGIN SYSTEM (login page) ----------------

if (document.getElementById("loginBtn") != null) {
    const students = [
        { roll: "2512001", password: "12345", name: "Kuldeep Dasgotra", branch: "CSE", semester: "3rd" },
        { roll: "CS101", password: "12345", name: "Aarav Sharma", branch: "CSE", semester: "3rd" },
        { roll: "CS102", password: "23456", name: "Riya Gupta", branch: "CSE", semester: "3rd" },
        { roll: "IT103", password: "34567", name: "Kabir Singh", branch: "IT", semester: "3rd" }
    ];

    const loginBtn = document.getElementById("loginBtn");
    const errorMsg = document.getElementById("errorMsg");
    const showPass = document.getElementById("showPass");


    loginBtn.addEventListener("click", function () {
        const username = document.getElementById("username").value.trim().toUpperCase();
        const password = document.getElementById("password").value;

        if (username === "" || password === "") {
            errorMsg.textContent = "Please enter both roll number and password.";
            return;
        }

        const student = students.find(s => s.roll === username && s.password === password);

        if (student) {

            const loggedInStudent = {
                roll: student.roll,
                name: student.name,
                branch: student.branch,
                semester: student.semester
            };
            sessionStorage.setItem("loggedInStudent", JSON.stringify(loggedInStudent));
            window.location.href = "student-portal.html";
        } else {
            errorMsg.textContent = "Invalid roll number or password.";
        }
    });

    showPass.addEventListener("click", function () {
        const password = document.getElementById("password");

        if (showPass.checked) {
            password.type = "text";
        } else {
            password.type = "password";
        }
    });
}


// ---------------- 10. STUDENT PORTAL (all portal pages) ----------------

if (document.getElementById("logoutBtn") != null) {
    // get the student saved at the time of login
    const savedStudent = sessionStorage.getItem("loggedInStudent");

    if (savedStudent == null) {
        // nobody is logged in, so go back to the login page
        window.location.href = "login.html";
    } else {
        const student = JSON.parse(savedStudent);

        document.getElementById("navName").textContent = student.name + " (Roll No: " + student.roll + ")";

        if (document.getElementById("welcomeMsg") != null) {
            const firstName = student.name.split(" ")[0];

            document.getElementById("welcomeMsg").textContent = "Welcome, " + firstName + "!";
            document.getElementById("studentName").textContent = student.name;
            document.getElementById("studentRoll").textContent = student.roll;
            document.getElementById("studentBranch").textContent = student.branch;
            document.getElementById("studentSemester").textContent = student.semester;

            const now = new Date();
            const hour = now.getHours();
            let message = "";

            if (hour < 12) {
                message = "Good Morning";
            } else if (hour < 17) {
                message = "Good Afternoon";
            } else {
                message = "Good Evening";
            }

            document.getElementById("greeting").textContent = message + "! Today is " + now.toDateString();
        }
    }

    document.getElementById("logoutBtn").addEventListener("click", function () {
        // ask before logout
        const answer = confirm("Do you really want to logout?");

        if (answer == true) {
            sessionStorage.removeItem("loggedInStudent");
            window.location.href = "login.html";
        }
    });
}


// ---------------- 11. STORAGE DEMO (storage demo page) ----------------

if (document.getElementById("storageBtn") != null) {
    document.getElementById("storageBtn").addEventListener("click", function () {
        const sessionValue = sessionStorage.getItem("loggedInStudent");
        let localValue = localStorage.getItem("mode");

        if (localValue == null) {
            localValue = "not saved yet (light mode)";
        }

        document.getElementById("storageResult").innerHTML =
            "<p><b>sessionStorage</b> (loggedInStudent): " + sessionValue + "</p>" +
            "<p><b>localStorage</b> (mode): " + localValue + "</p>";
    });
}


// ---------------- 12. MARKS CALCULATOR (marks calculator page) ----------------
if (document.getElementById("calcBtn") != null) {
    const calcBtn = document.getElementById("calcBtn");
    const clearCalcBtn = document.getElementById("clearCalcBtn");
    const calcError = document.getElementById("calcError");
    const resultBox = document.getElementById("resultBox");

    function getGrade(percentage) {
        if (percentage >= 90) {
            return "A+";
        } else if (percentage >= 80) {
            return "A";
        } else if (percentage >= 70) {
            return "B";
        } else if (percentage >= 60) {
            return "C";
        } else if (percentage >= 50) {
            return "D";
        } else if (percentage >= 40) {
            return "E";
        } else {
            return "F";
        }
    }

    function calculateMarks() {
        let total = 0;
        calcError.textContent = "";
        resultBox.style.display = "none";


        for (let i = 1; i <= 5; i++) {
            const text = document.getElementById("marks" + i).value;

            if (text === "") {
                calcError.textContent = "Please enter marks for all 5 subjects.";
                return;
            }

            const marks = Number(text);

            if (marks < 0 || marks > 100) {
                calcError.textContent = "Marks of subject " + i + " must be between 0 and 100.";
                return;
            }

            total = total + marks;
        }

        const percentage = (total / 500) * 100;
        const grade = getGrade(percentage);

        resultBox.classList.remove("pass", "fail");
        let resultText = "";

        if (grade == "F") {
            resultText = "Fail";
            resultBox.classList.add("fail");
        } else {
            resultText = "Pass";
            resultBox.classList.add("pass");
        }

        resultBox.innerHTML =
            "<p>Total Marks: <b>" + total + " / 500</b></p>" +
            "<p>Percentage: <b>" + percentage.toFixed(2) + "%</b></p>" +
            "<p>Grade: <b>" + grade + "</b></p>" +
            "<p>Result: <b>" + resultText + "</b></p>";
        resultBox.style.display = "block";
    }

    function clearCalculator() {
        for (let i = 1; i <= 5; i++) {
            document.getElementById("marks" + i).value = "";
        }
        calcError.textContent = "";
        resultBox.style.display = "none";
    }

    calcBtn.addEventListener("click", calculateMarks);
    clearCalcBtn.addEventListener("click", clearCalculator);
}


// ---------------- 13. ADMISSION FORM VALIDATION (admission page) ----------------
// The form is checked here first (in the browser).
// If everything is correct, the form is sent to process_admission.php,
// where PHP checks the data again on the server and saves it in the database.
if (document.getElementById("admissionForm") != null) {
    const admissionForm = document.getElementById("admissionForm");
    const successMsg = document.getElementById("successMsg");
    const courseSelect = document.getElementById("course");
    const courseInfo = document.getElementById("courseInfo");

    function isEmailValid(email) {
        const atPosition = email.indexOf("@");
        const dotPosition = email.lastIndexOf(".");

        if (atPosition < 1 || atPosition != email.lastIndexOf("@")) {
            return false;
        }
        if (dotPosition < atPosition + 2 || dotPosition == email.length - 1) {
            return false;
        }
        if (email.indexOf(" ") != -1) {
            return false;
        }
        return true;
    }

    function isMobileValid(mobile) {
        if (mobile.length != 10) {
            return false;
        }
        for (let i = 0; i < mobile.length; i++) {
            if (mobile[i] < "0" || mobile[i] > "9") {
                return false;
            }
        }
        return true;
    }

    function clearMessages() {
        const errors = document.querySelectorAll(".error-msg");
        for (let i = 0; i < errors.length; i++) {
            errors[i].textContent = "";
        }
        successMsg.textContent = "";
        courseInfo.textContent = "";
    }

    admissionForm.addEventListener("submit", function (event) {
        clearMessages();

        let isValid = true;

        const name = document.getElementById("name").value.trim();
        const roll = document.getElementById("roll").value.trim();
        const email = document.getElementById("email").value.trim();
        const dob = document.getElementById("dob").value;
        const mobile = document.getElementById("mobile").value.trim();
        const gender = document.querySelector('input[name="gender"]:checked');
        const course = courseSelect.value;
        const address = document.getElementById("address").value.trim();

        if (name === "") {
            document.getElementById("nameError").textContent = "Please enter your name.";
            isValid = false;
        }

        if (roll === "") {
            document.getElementById("rollError").textContent = "Please enter your roll number.";
            isValid = false;
        } else if (roll.length < 3 || roll.length > 20) {
            document.getElementById("rollError").textContent = "Roll number must have 3 to 20 characters.";
            isValid = false;
        }

        if (email === "") {
            document.getElementById("emailError").textContent = "Please enter your email.";
            isValid = false;
        } else if (isEmailValid(email) == false) {
            document.getElementById("emailError").textContent = "Please enter a valid email (example: name@gmail.com).";
            isValid = false;
        }

        if (dob === "") {
            document.getElementById("dobError").textContent = "Please select your date of birth.";
            isValid = false;
        } else if (new Date(dob) > new Date()) {
            document.getElementById("dobError").textContent = "Date of birth cannot be in the future.";
            isValid = false;
        }

        if (mobile === "") {
            document.getElementById("mobileError").textContent = "Please enter your mobile number.";
            isValid = false;
        } else if (isMobileValid(mobile) == false) {
            document.getElementById("mobileError").textContent = "Mobile number must have exactly 10 digits.";
            isValid = false;
        }

        if (gender == null) {
            document.getElementById("genderError").textContent = "Please select your gender.";
            isValid = false;
        }

        if (course === "") {
            document.getElementById("courseError").textContent = "Please select a course.";
            isValid = false;
        }

        if (address === "") {
            document.getElementById("addressError").textContent = "Please enter your address.";
            isValid = false;
        }

        // if there is any mistake, stop the form from going to PHP
        // (if there is no mistake, the form is submitted to process_admission.php)
        if (isValid == false) {
            event.preventDefault();
        }
    });

    // Reset button
    admissionForm.addEventListener("reset", clearMessages);

    // show course duration when a course is selected (change event)
    courseSelect.addEventListener("change", function () {
        const course = courseSelect.value;
        let info = "";

        if (course == "btech") {
            info = "B.Tech duration: 4 years";
        } else if (course == "mtech") {
            info = "M.Tech duration: 2 years";
        } else if (course == "bba") {
            info = "BBA duration: 3 years";
        } else if (course == "mba") {
            info = "MBA duration: 2 years";
        }

        courseInfo.textContent = info;
    });
}


// ---------------- 14. ADMIN PAGE AND PHP RESULT PAGE (PHP pages) ----------------

// ask before deleting a record (admin_admissions.php)
const deleteForms = document.querySelectorAll(".delete-form");

for (let i = 0; i < deleteForms.length; i++) {
    deleteForms[i].addEventListener("submit", function (event) {
        const studentName = this.getAttribute("data-name");
        const answer = confirm("Are you sure you want to delete the record of " + studentName + "?");

        // if the user clicks Cancel, the form is not sent and nothing is deleted
        if (answer == false) {
            event.preventDefault();
        }
    });
}

// "Go Back to the Form" link on the error page (process_admission.php)
// it goes one page back, so the typed data is still in the form
const backLink = document.getElementById("backLink");

if (backLink != null) {
    backLink.addEventListener("click", function (event) {
        event.preventDefault();
        history.back();
    });
}
