//forward traversal
// const str = 'hello';

// for(let i = 0; i < str.length; i++){
//     console.log(str[i])
// }

//Backward traversal

// for(let i = str.length - 1; i >= 0; i--){
//     console.log(str[i])
// }


//Approach-1 - Built in method
// function reverseString(str){
//     return str.split("").reverse().join("")
// }
// console.log(reverseString("hello"))



//Approach-2 --- Forward traversal and prepending
// function reverseString(str){
//     let reversed = "";

//     for(let i = 0; i < str.length; i++){
//         reversed = str[i] + reversed
//     }

//     return reversed
// }

// console.log(reverseString("hello"))



//Approach-3 ---> Backward traversel
// function reverseString(str){
//     let reversed = "";

//     for(let i = str.length - 1; i >= 0; i--){
//         reversed += str[i]
//     }

//     return reversed;
// }

// const str = "hello";
// console.log(reverseString(str))




//Approach-4
// function reverseString(str){
//     const character = [];

//     for(let i = str.length - 1; i >= 0; i--){
//         character.push(str[i])
//     }

//     return character.join("")
// }

// console.log(reverseString("hello"))




//Approach-5 ---> Two pointer algorithm
// function reverseString(str){
//     const character = str.split("")

//     let left = 0;
//     let right = character.length - 1;

//     while(left < right){
//         const temp = character[left]
//         character[left] = character[right]
//         character[right] = temp

//         left++;
//         right--;
//     }

//     return character.join("")
// }

// console.log(reverseString("Manash"));




//Shorter implementation using destructuring
// function reverseString(str){
//     const character = str.split("")

//     let left = 0;
//     let right = character.length - 1;

//     while(left < right){
//         [character[left], character[right]] = [character[right], character[left]]

//         left++;
//         right--
//     }

//     return character.join("");
// }

// console.log(reverseString("Mnahsjh"));




// Reverse digits
// function reverseDigits(number){
//     const str = String(number);

//     let result = "";

//     for(let i = str.length - 1; i >= 0; i--){
//         result += str[i]
//     }

//     return result
// }

// console.log(reverseDigits(12345));



//Reverse word order
// function reverseOrder(str){
//     const words = str.split(" ");

//     const result = [];

//     for(let i = words.length - 1; i >= 0; i--){
//         result.push(words[i])
//     }

//     return result.join(" ")
// }

// console.log(reverseOrder("I Love You"))




//Reverse an array
function reverseArray(arr){
    let left = 0
    let right = arr.length - 1;

    while(left < right){
        [arr[left], arr[right]] = [arr[right], arr[left]];

        left++;
        right--;
    }

    return arr;
}

const num = [10, 20, 30, 40 , 50];
console.log(reverseArray(num))


