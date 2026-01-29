//Laboratory Activity 2: TypeScript Variable Types
//Section 1:Primitive Types
var studentName = "Jordan Salvatin";
console.log("Student Name:", studentName);
var age = 21;
console.log("Age:", age);
var isEnrolled = true;
console.log("Is Enrolled:", isEnrolled);
var studentId = 67420;
console.log("Student ID:", studentId);
var courseName = "Application Development 1";
console.log("Course Name:", courseName);
//Section 2: Null and Undefined
var middleName = null;
console.log("Middle Name:", middleName);
var graduationYear;
console.log("Graduation Year:", graduationYear);
var emailAddress = "20237144@s.ubaguio.edu";
console.log("Email Address:", emailAddress);
//Section 3:Number Operations
var num1 = 25;
var num2 = 17;
var sum = num1 + num2;
console.log("Sum:", sum);
//Section 4: Arrays
var favoriteColors = ["Brown", "Black", "White"];
console.log("Favorite Colors:", favoriteColors);
var testScores = [85, 90, 88, 92, 87];
console.log("Test Scores:", testScores);
var mixedArray = ["Jordan", 21, "IT Student", 2026];
console.log("Mixed Array:", mixedArray);
//Section 5:Tuples
var studentTuple = ["Jordan", 21, true];
console.log("Tuple Name:", studentTuple[0]);
console.log("Tuple Age:", studentTuple[1]);
console.log("Tuple Status:", studentTuple[2]);
//Section 6: Object Types
var student = {
    name: "Jordan Salvatin",
    id: 67420,
    isActive: true
};
console.log("Student Object:", student);
var book = {
    title: "Salem's Lot",
    author: "Stephen King",
    pages: 67,
    isAvailable: true
};
console.log("Book Object:", book);
var course = {
    courseCode: "APPDEV1",
    courseName: "Application Development 1",
    units: 3,
    instructor: "Erna Kristi Martinez"
};
console.log("Course Object:", course);
