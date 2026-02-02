// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(numbers){
    // console.log(numbers)
    let sum = 0;
    for (num of numbers){
        // console.log(num);
        sum = num + sum;
    }
    let arrayLength = numbers.length;
    let average = sum / arrayLength;
    return average;
    // return sum;
}
let numberArray =[10,20,40,30,25];
const average = make_avg(numberArray)
console.log(average);