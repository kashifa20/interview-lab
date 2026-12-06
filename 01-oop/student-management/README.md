
# Student Management System

## 1. What it is

Object-Oriented Programming (OOP) is a programming approach
where we organize code using classes and objects.

A class is a blueprint that defines properties and methods.
An object is an instance created using that class.

## 2. Why it exists

OOP helps us group related data and functionality together.

In this project, student information such as name, roll
number and marks is stored together. Methods are used to
perform operations on that information.

This makes the code easier to organize, reuse and maintain.

## 3. How it works

- Constructor: Initializes the student details when an
  object is created.
- this keyword: Refers to the current object and accesses
  its properties.
- getResult(): Checks whether the student has passed or failed.
- displayDetails(): Displays all student information.

## 4. What I built

I created a Student Management System using JavaScript.

The program:
- Creates a Student class.
- Stores name, roll number and marks.
- Checks Pass or Fail based on a minimum of 40 marks.
- Creates three student objects.
- Stores the objects in an array.
- Uses a for...of loop to display student details.
- Calculates total students and average marks.
- Tests different marks as edge cases.

## 5. Interview trap

A common misunderstanding is thinking that a class and
an object are the same.

They are different:
- Class is a blueprint.
- Object is an actual instance of that blueprint.

A class defines the structure, while objects hold
individual data.

## 6. Interview question

Q: What is the difference between a class and an object?

Answer:

A class is a blueprint that defines properties and methods.
An object is an instance of a class containing actual values.

For example, Student is a class, while Kashifa's student
record is an object of that class.

## 7. How to run

Run the following command from this folder:

node student.js
