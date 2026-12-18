//Reverse a string using backward traversal
// function reverseString(str){
//     let result = "";

//     for(let i = str.length - 1; i >= 0; i--){
//         result += str[i]
//     }

//     return result;
// }

// console.log(reverseString("hello"))


//Reverse a string using forward traversal
// function reverseString(str){
//     let result = "";

//     for(let i = 0; i < str.length; i++){
//         result = str[i] + result
//     }

//     return result;
// }

// console.log(reverseString("hello"))





//Reverse using an array and join
// function reverseString(str){
//     const result = [];

//     for(let i = str.length - 1; i >= 0; i--){
//         result.push(str[i])
//     }

//     return result.join("")
// }

// console.log(reverseString("javascript"));




//Reverse a string using a while loop
// function reverseString(str){
//     const result = [];

//     let i = str.length - 1;

//     while (i >= 0){
//         result.push(str[i])
//         i--;
//     }

//     return result.join("")
// }

// console.log(reverseString("hello"))




//Reverse a string using two pointers
// function reverseString(str){
//     const chars = str.split("");

//     let left = 0;
//     let right = chars.length - 1;

//     while(left < right){
//         const temp = chars[left];

//         chars[left] = chars[right];
//         chars[right] = temp;

//         left++;
//         right--;
//     }

//     return chars.join("");
// }

// console.log(reverseString("Manash"));




//Reverse a string using recursion
// function reverseString(str){
//     const chars = str.split("");

//     function swap(left, right){
//         if(left >= right){
//             return
//         }

//         const temp = chars[left]

//         chars[left] = chars[right];
//         chars[right] = temp

//         swap(left+1, right-1)
//     }

//     swap(0, chars.length - 1)

//     return chars.join("")
// }

// console.log(reverseString("hello"));




//Reverse an array in place
// function reverseArray(arr){
//     let left = 0;
//     let right = arr.length - 1;

//     while(left < right){
//         const temp = arr[left];

//         arr[left] = arr[right];
//         arr[right] = temp;

//         left++;
//         right--;
//     }

//     return arr
// }

// console.log(reverseArray([10,20,30,40,50]))


//Reverse a number
