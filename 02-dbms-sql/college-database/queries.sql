-- 1. Display all students
SELECT * FROM students;

-- 2. Display names and marks
SELECT name, marks FROM students;

-- 3. Students scoring above 70
SELECT * FROM students WHERE marks > 70;

-- 4. Sort by marks (highest first)
SELECT * FROM students ORDER BY marks DESC;

-- 5. Students from department 1
SELECT * FROM students WHERE department_id = 1;

-- 6. Count total students
SELECT COUNT(*) FROM students;

-- 7. Join students with departments
SELECT students.name, departments.department_name
FROM students
INNER JOIN departments
ON students.department_id = departments.department_id;

-- 8. Count students in each department
SELECT department_id, COUNT(*)
FROM students
GROUP BY department_id;

-- 9. Departments with more than 1 student
SELECT department_id, COUNT(*)
FROM students
GROUP BY department_id
HAVING COUNT(*) > 1;

-- 10. Display unique department IDs
SELECT DISTINCT department_id FROM students;

-- 11. Display first 2 students
SELECT * FROM students LIMIT 2;

-- 12. Calculate average marks
SELECT AVG(marks) FROM students;

-- 13. Find highest and lowest marks
SELECT MAX(marks), MIN(marks) FROM students;

-- 14. Students with marks between 40 and 80
SELECT * FROM students WHERE marks BETWEEN 40 AND 80;

-- 15. Students from departments 1 or 2
SELECT * FROM students WHERE department_id IN (1, 2);

-- 16. Names starting with S
SELECT * FROM students WHERE name LIKE 'S%';