// Q1.Find Grades 
function findGrades(marks){
     m = (marks/10);
    switch(m){
        case 1:
            console.log("The grade will be E");
            break;
        case 2:
            console.log("The grade will be D");
            break;
        case 3:
            console.log("The grade will be C");
            break;
        case 4:
            console.log("The grade will be B");
            break;
        default:
            console.log("The grade will be A");
            break;

    }
}
const grade = prompt("Enter the marks : ")
findGrades(grade);
//End Q1

//Q2. Get Value 
// You are provided with a table containing some characters and their corresponding values. Your task will be to find the value from the 
// table corresponding to an input character and return it. 
// | P or p - PrepBytes | 
// | Z or z - Zenith |  
// | E or e - Expert Coder |  
// | D or d - Data Structure | 
// Note: You have to complete getValue function. No need to take any input.

function getValue(value){
    if(value =='P' || value =='p'){
        console.log("PrepBytes");
    }
    else if(value =='Z' || value =='z'){
    console.log("Zenith");
    }
    else if(value =='E' || value =='e'){
    console.log("Expert Coder");
    }
    else if(value =='D' || value =='d'){
    console.log("Data Structure");
    }
    else{
        console.log("Enter valid input : ");
        
    }
}

const ch = prompt("Enter the input character");
getValue(ch);
//end-2

// Q3. Find the maximum out of three numbers. 
// Take three numbers and print the largest number among them if all of three are same print −1−1. 
// Note: You have to complete Max_out_of_three. No need to take any input.

function Max_out_of_three(a,b,c){
    if(a==b==c){
        console.log("-1-1");
    }else if(a>b&&a>c){
        console.log("A is Largest number")
    }else if(b>c){
        console.log("B is Largest number")
    } else{
        console.log("C is Largest number");
        
    }
}
Max_out_of_three(10,1,4);

//end-3


//Q4 You are given 33 distinct integers X, Y and Z and your task is to find and return the second smallest integer among the three provided 
// integers. 
// Note: You have to complete findSndSmallest function. No need to take any input.

function findSndSmallest(a,b,c) {
const min = Math.min(a,b,c);
const max = Math.max(a,b,c);
const res = a+b+c - min - max;
console.log(res);
}
findSndSmallest(7,30,5);
// end-4

// Q5. Check whether the triangle is Acute or Obtuse 
// Write a program takes takes three angles and checks whether the triangle is acute or obtuse. 
// Note: You have to complete Triangle_Check. No need to take any input 

function Triangle_Check (x,y,z){
    if(x+y+z <= 180){
        if(x<90 && y<90 &&z<90){
            console.log("Triangle is acute");
        }else{
            console.log("Triangle is Obtuse");
        }
    }else{
    console.log("Triangle is Invalid");
    }
}

Triangle_Check(20,90,10);
//end (Q5)