// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function numbers(number){
//   console.log(number);
    if(number % 2 ===0){
        let result = number /2;
        return result;
    }
    else{
        let result = number * 2;
         return result;
    }
   
}

const result = numbers(8);
console.log('The Result is:',result);