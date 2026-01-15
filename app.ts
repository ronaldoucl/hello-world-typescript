console.log("Hello World!");

const title = document.getElementById("hello-world-heading");

if (title) {  
  title.innerText = "Hello World from the DOM!";
}

const fullName: string = "Ronaldo Campos Lucas";
const course: string = "CSE 310: Applied Programming";
const year: number = 2026;

const nameElement = document.getElementById("name");
const courseElement = document.getElementById("course");
const yearElement = document.getElementById("year");

if (nameElement) {
  nameElement.innerText = `Name: ${fullName}`;
}

if (courseElement) {
  courseElement.innerText = `Course: ${course}`;
}

if (yearElement) {
  yearElement.innerText = `Year: ${year}`;
}