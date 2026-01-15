console.log("Hello World!");
var title = document.getElementById("hello-world-heading");
if (title) {
    title.innerText = "Hello World from the DOM!";
}
var fullName = "Ronaldo Campos Lucas";
var course = "CSE 310: Applied Programming";
var year = 2026;
var nameElement = document.getElementById("name");
var courseElement = document.getElementById("course");
var yearElement = document.getElementById("year");
if (nameElement) {
    nameElement.innerText = "Name: ".concat(fullName);
}
if (courseElement) {
    courseElement.innerText = "Course: ".concat(course);
}
if (yearElement) {
    yearElement.innerText = "Year: ".concat(year);
}
