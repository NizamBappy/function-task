
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.


function countZero(string){
    // console.log(string);
    let count = 0;
    for(str of string){
        // console.log(str);
        if(str === '0'){
            count++;
        }
    }
    // for(let i = 0; i<string.length; i++){
    //     // console.log(string[i]);
    //     if(string[i] === '0'){
    //         count++;
    //     }
    // }
    return count;

}



let binaryStr = '10101010';
let result = countZero(binaryStr);
console.log('The count number of zero is:',result);


// let str = 'helleo woreld';
// let stra = str.split(' ');
// // console.log(stra);
// let arr = ['a','b','c','d','e']

// // console.log(arr.includes('e'));
// let count = 0;

// for(i = 1; i < str.length; i++){
//     if(str[i] === 'e')
//         count++;
// }
// console.log(count);