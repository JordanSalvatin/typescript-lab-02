//Laboratory Activity 2: TypeScript Variable Types

//Section 1:Primitive Types

let studentName: string = "Jordan Salvatin";
console.log("Student Name:", studentName);

let age: number = 21;
console.log("Age:", age);

let isEnrolled: boolean = true;
console.log("Is Enrolled:", isEnrolled);

let studentId: number = 67420;
console.log("Student ID:", studentId);

let courseName: string = "Application Development 1";
console.log("Course Name:", courseName);

//Section 2: Null and Undefined
let middleName: string | null = null;
console.log("Middle Name:", middleName);

let graduationYear: number | undefined;
console.log("Graduation Year:", graduationYear);

let emailAddress: string | null = "20237144@s.ubaguio.edu";
console.log("Email Address:", emailAddress);

//Section 3:Number Operations
let num1: number = 25;
let num2: number = 17;
let sum: number = num1 + num2;
console.log("Sum:", sum);

//Section 4: Arrays
let favoriteColors: string[] = ["Brown", "Black", "White"];
console.log("Favorite Colors:", favoriteColors);

let testScores: number[] = [85, 90, 88, 92, 87];
console.log("Test Scores:", testScores);

let mixedArray: (string | number)[] = ["Jordan", 21, "IT Student", 2026];
console.log("Mixed Array:", mixedArray);

//Section 5:Tuples
let studentTuple: [string, number, boolean] = ["Jordan", 21, true];
console.log("Tuple Name:", studentTuple[0]);
console.log("Tuple Age:", studentTuple[1]);
console.log("Tuple Status:", studentTuple[2]);

//Section 6: Object Types
let student: {
  name: string;
  id: number;
  isActive: boolean;
} = {
  name: "Jordan Salvatin",
  id: 67420,
  isActive: true
};
console.log("Student Object:", student);

let book: {
  title: string;
  author: string;
  pages: number;
  isAvailable: boolean;
} = {
  title: "Salem's Lot",
  author: "Stephen King",
  pages: 67,
  isAvailable: true
};
console.log("Book Object:", book);

let course: {
  courseCode: string;
  courseName: string;
  units: number;
  instructor: string;
} = 
{
  courseCode: "APPDEV1",
  courseName: "Application Development 1",
  units: 3,
  instructor: "Erna Kristi Martinez"
};
console.log("Course Object:", course);





