//Given an array of numbers and find out the second highest numbers

//Approach 1 - sorting

// function findsecondLargest(numbers){
//     if(numbers.length < 2){
//         return null;
//     }

//     const sorted = [...numbers].sort((a,b)=>b-a);
//     const largest = sorted[0]

//     for(let i = 1; i < sorted.length; i++){
//         if(sorted[i] !== largest){
//             return sorted[i]
//         }
//     }
//     return null
// }

// const numbers = [10, 40, 25, 80, 80, 65, 30];
// console.log(findsecondLargest(numbers))

//but this appraoach requires additonal memory 





//Approach 2 - Set and sorting
// function secondLargest(numbers){
//     const uniqueNumbers = [...new Set(numbers)];

//     if(uniqueNumbers.length < 2){
//         return null
//     }

//     uniqueNumbers.sort((a,b) => b - a);

//     return uniqueNumbers[1];
// }

// const numbers = [10, 40, 25, 80, 80, 65, 30];
// console.log(secondLargest(numbers))




//Approach 3 - Two separate traversals
// Step 1 - Find the largest number

// const numbers = [10, 40, 25, 80, 80, 65, 30];
// let largest = numbers[0]

// for (let i = 1; i < numbers.length; i++){
//     if(numbers[i] > largest){
//         largest = numbers[i]
//     }
// }

// console.log(largest)

//Step 2 - Find the second largest distinct numbers
// let secondlargest = -Infinity;

// for(const current of numbers){
//     if(current < largest &&
//         current > secondlargest
//     ){
//         secondlargest = current
//     }
// }

// console.log(secondlargest)



//complete solution

// function findsecondLargest(numbers){
//     if(numbers.length < 2){
//         return null
//     }

//     let largest = numbers[0];

//     //First traversal
//     for(let i = 1; i < numbers.length; i++){
//         if(numbers[i] > largest){
//             largest = numbers[i]
//         }
//     }

//     let secondLargest = -Infinity
//     //second traversal
//     for(const current of numbers){
//         if(current < largest &&
//             current > secondLargest
//         ){
//             secondLargest = current
//         }
//     }

//     return secondLargest === -Infinity ? null : secondLargest;
// }

// console.log(findsecondLargest([10, 40, 25, 80, 80, 65, 30]))



//Approach - 4 -> Optimal single pass solution
function findsecondLargest(numbers){
    if(numbers.length < 2){
        return null
    }

    let largest = -Infinity;
    let secondLargest = -Infinity;

    for(const current of numbers){
        if(current > largest){
            secondLargest = largest
            largest = current
        } else if(
            current < largest &&
            current > secondLargest
        ){
            secondLargest = current
        }
    }

    return secondLargest === -Infinity ? null : secondLargest
}

const numbers = [10, 40, 25, 80, 80, 65, 30];
console.log(findsecondLargest(numbers));