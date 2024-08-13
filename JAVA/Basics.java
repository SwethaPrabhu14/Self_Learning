// JAVA:
//     ->Java is a popular programming language, created in 1995.

// Used:
//     ->Mobile applications (specially Android apps)
//     ->Desktop applications
//     ->Web applications
//     ->Web servers and application servers
//     ->Games
//     ->Database connection
//     ->And much, much more!

// Basic Syntax:

// Main Class:
// public class Basics {
// public static void main(String[] args) {
//     System.out.println("Hello World");
// }
// }

// Static:
// public static void main(String[] args) {
//     System.out.println("Hello World");
//   }

// JAVA VARIABLES:

// Syntax:
// type variableName = value;

// Example:
// int myNum = 5;
// float myFloatNum = 5.99f;
// char myLetter = 'D';
// boolean myBool = true;
// String myText = "Hello";

// JAVA DATATYPES:
//     ->String,int,float,double,char,boolean,byte,long,short.

// JAVA TYPE CASTING:
// In Java, there are two types of casting:

// Widening Casting (automatically) - converting a smaller type to a larger type size
// byte -> short -> char -> int -> long -> float -> double
// (BSCILFD)
// Narrowing Casting (manually) - converting a larger type to a smaller size type
// double -> float -> long -> int -> char -> short -> byte

// Widening Casting:
// public class Main {
//     public static void main(String[] args) {
//       int myInt = 9;
//       double myDouble = myInt; // Automatic casting: int to double
  
//       System.out.println(myInt);      // Outputs 9
//       System.out.println(myDouble);   // Outputs 9.0
//     }
//   }

// Narrowing Casting:
// public class Main {
//     public static void main(String[] args) {
//       double myDouble = 9.78d;
//       int myInt = (int) myDouble; // Manual casting: double to int
  
//       System.out.println(myDouble);   // Outputs 9.78
//       System.out.println(myInt);      // Outputs 9
//     }
//   }

// JAVA OPERATORS:

//     ->Arithmetic operators
//     ->Assignment operators
//     ->Comparison operators
//     ->Logical operators
//     ->Bitwise operators

// 1. Arithmetic operators:
// -> +, -, *, /, %,++,--

// Example:
// int num1 = 10;
// int num2 = 5;
// int sum = num1 + num2; // Outputs 15

// 2. Assignment operators:
// -> =,+=,-=,*=,/=,&=,|=,^=,>>=,<<=

// Example:
// int x = 10;
// x += 5;

// 3. Comparison operators:

// Operator	         Name	                    Example	
//  ==	               Equal to	                     x == y	
//  !=	               Not equal	                 x != y	
//  >	              Greater than	                 x > y	
//  <	               Less than	                 x < y	
//  >=	         Greater than or equal to	         x >= y	
//  <=             Less than or equal to	         x <= y

// Example:
// int x = 5;
// int y = 3;
// System.out.println(x > y);

// 4. Logical operators:

// Operator	 Name	          Example
//  && 	  Logical and		x < 5 &&  x < 10	
//  || 	  Logical or		x < 5 || x < 4	
//  !	  Logical not		!(x < 5 && x < 10)

// JAVA STRINGS:

// 1.length()
// 2.toUpperCase()
// 3.toLowerCase()
// 4.indexOf()

// String Concatention:

// Method 1:
// String firstName = "John";
// String lastName = "Doe";
// System.out.println(firstName + " " + lastName);

// Method 2:
// String firstName = "John ";
// String lastName = "Doe";
// System.out.println(firstName.concat(lastName));

// Numbers and Strings:

// 1.
// int x = 10;
// int y = 20;
// int z = x + y;  // z will be 30

// 2.
// String x = "10";
// String y = "20";
// String z = x + y;  // z will be 1020

// 3.
// String x = "10";
// int y = 20;
// String z = x + y;  // z will be 1020

// Special Character:
		
// Escape character               Result	   Name
//      \'	                        '	  Single quote
//      \"	                        "	  Double quote
//      \\	                        \	  Backslash

//  \n -> New Line	
//  \r	-> Carriage Return	
//  \t	-> Tab	
//  \b	-> Backspace	
//  \f	-> Form Feed

// JAVA MATH:

// 1.Math.min()
// 2.Math.max()
// 3.Math.sqrt()
// 4.Math.abs()
// 5.Math.pow(base, exponent)
// 6.Math.random()

// JAVA BOOLEAN:

// 1.YES / NO
// 2.ON / OFF
// 3.TRUE / FALSE

// Conditional Statements:

// 1. if statement:
// Syntax:
// if (condition) {
//     // block of code to be executed if the condition is true
//   }
// Example:
// if (20 > 18) {
//     System.out.println("20 is greater than 18");
//   }

// 2. if-else statement:
// Syntax:
// if (condition) {
//     // block of code to be executed if the condition is true
// } else {
//     // block of code to be executed if the condition is false
// }
// Example:
// int time = 20;
// if (time < 18) {
//   System.out.println("Good day.");
// } else {
//   System.out.println("Good evening.");
// }
// // Outputs "Good evening."

// 3. else if statement:
// Syntax:
// if (condition1) {
//     // block of code to be executed if condition1 is true
//   } else if (condition2) {
//     // block of code to be executed if the condition1 is false and condition2 is true
//   } else {
//     // block of code to be executed if the condition1 is false and condition2 is false
//   }
// Example:
// int time = 22;
// if (time < 10) {
//   System.out.println("Good morning.");
// } else if (time < 18) {
//   System.out.println("Good day.");
// } else {
//   System.out.println("Good evening.");
// }
// // Outputs "Good evening."

// JAVA SWITCH STATEMENT:

// Syntax:
// switch(expression) {
//     case x:
//       // code block
//       break;
//     case y:
//       // code block
//       break;
//     default:
//       // code block
//   }
// Example:
// int day = 4;
// switch (day) {
//   case 1:
//     System.out.println("Monday");
//     break;
//   case 2:
//     System.out.println("Tuesday");
//     break;
//   case 3:
//     System.out.println("Wednesday");
//     break;
//   case 4:
//     System.out.println("Thursday");
//     break;
//   case 5:
//     System.out.println("Friday");
//     break;
//   case 6:
//     System.out.println("Saturday");
//     break;
//   case 7:
//     System.out.println("Sunday");
//     break;
// }
// Outputs "Thursday" (day 4)

// JAVA LOOP:

// 1.While loop:
// Syntax:
// while (condition) {
//     // code block to be executed
//   }
// Example:
// int i = 0;
// while (i < 5) {
//   System.out.println(i);
//   i++;
// }

// 2.do-while loop:
// // Syntax:
// do {
//     // code block to be executed
//   }
//   while (condition);
// Example:
// int i = 0;
// do {
//   System.out.println(i);
//   i++;
// }
// while (i < 5);

// 3.for loop:
// Syntax:
// for (statement 1; statement 2; statement 3) {
//     // code block to be executed
//   }
// Example:
// for (int i = 0; i < 5; i++) {
//     System.out.println(i);
//   }

// 4.Nested For Loop:
// Example:
// // Outer loop
// for (int i = 1; i <= 2; i++) {
//     System.out.println("Outer: " + i); // Executes 2 times
    
//     // Inner loop
//     for (int j = 1; j <= 3; j++) {
//       System.out.println(" Inner: " + j); // Executes 6 times (2 * 3)
//     }
//   } 

// JAVA JUMP STATEMENTS:
// 1.Break:
// Example:
// for (int i = 0; i < 10; i++) {
//     if (i == 4) {
//       break;
//     }
//     System.out.println(i);
//   }

// 2.Continue:
// Example:
// for (int i = 0; i < 10; i++) {
//     if (i == 4) {
//       continue;
//     }
//     System.out.println(i);
//  }
