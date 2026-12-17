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
function reverseString(str){
    let reversed = "";

    for(let i = str.length - 1; i >= 0; i--){
        reversed += str[i]
    }

    return reversed;
}

const str = "hello";
console.log(reverseString(str))