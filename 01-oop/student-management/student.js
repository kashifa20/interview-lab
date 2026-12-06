
class Student {
    // 1. Constructor
    constructor(name, rollNumber, marks) {
        this.name = name;
        this.rollNumber = rollNumber;
        this.marks = marks;
    }

    // 2. Check result
    getResult() {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }

    // 3. Display details
    displayDetails() {
        console.log("Name: " + this.name);
        console.log("Roll Number: " + this.rollNumber);
        console.log("Marks: " + this.marks);
        console.log("Result: " + this.getResult());
        console.log("");
    }
}

// 4. Create objects OUTSIDE the class
const student1 = new Student("Kashifa", 101, 85);
const student2 = new Student("Ayesha", 102, 35);
const student3 = new Student("Rahul", 103, 72);

// 5. Display details
//student1.displayDetails();
//student2.displayDetails();
//student3.displayDetails();


//Store students in an array
const students = [student1, student2, student3];

// Display details using a loop
for (const student of students) {
    student.displayDetails();
}

// Calculate total and average marks
let totalMarks = 0;

for (const student of students) {
    totalMarks += student.marks;
}

const average = totalMarks / students.length;

console.log("Total Students: " + students.length);
console.log("Average Marks: " + average);

// Test cases
console.log("\nEdge Case Testing:");

const testMarks = [85, 40, 39, 0, 100];

for (const marks of testMarks) {
    const testStudent = new Student("Test", 999, marks);
    console.log(marks + " marks: " + testStudent.getResult());
}