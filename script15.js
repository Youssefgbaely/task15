//solve the forward questions only with higher order function (HOF)

/*1- You have an array of numbers.
Create a new array where every number is multiplied by 2.
const numbers = [1, 2, 3, 4]*/

function multipliedBy2() {
    const numbers = [1, 2, 3, 4];
    const newArray = numbers.map((_, index) => {
        return numbers[index] * 2;
    })
    console.log(newArray)
}
multipliedBy2();




/*2- Create a new array that contains only the even numbers.
const numbers = [1, 2, 3, 4, 5, 6];*/

function onlyEvenNumber(){
    const numbers = [1, 2, 3, 4, 5, 6];
    const newArray = numbers.filter((_ , index) =>numbers[index]%2==0 );
    console.log(newArray)
}
onlyEvenNumber();




/*3- Count how many times each fruit appears in the array.
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"]
output => {
  apple: 3,
  banana: 2,
  orange: 1
}*/

function countFruits(){
    const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"]
    let countApple = 0;
    let countBanana = 0;
    let countOrange = 0;
    fruits.forEach((_ , index) =>{
        if(fruits[index] === "apple"){
            countApple+=1;
        }
        else if(fruits[index] === "banana"){
            countBanana++;
        }
        else{
            countOrange++;
        }
    })
    let fruitsObject = {
        apple: countApple,
        banana: countBanana,
        Orange: countOrange
    }
    console.log(fruitsObject);
}
countFruits();




/*4- Find the first word whose length is greater than 5 characters.
const words = ["hi", "cat", "elephant", "dog"];*/

function foundSpecificLength(){
    const words = ["hi", "cat", "elephant", "dog"];
    let found = false; 
    const length5 = words.some((_ , index) =>{
        if(words[index].length > 5){
            found = true;
            console.log(words[index]);
        }
    })
    
}
foundSpecificLength();





/* 5- A student fails if their grade is below 50.
Check if there is at least one failed student.
const grades = [90, 70, 40, 88];
output => true*/

function studentsResult (){
    const grades = [90, 70, 40, 88];
    let pass = true;
    const result = grades.every((_ ,index) => {
        return grades[index] <50;
    })
    console.log(result)
}
studentsResult();
