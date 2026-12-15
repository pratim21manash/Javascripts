// Given an array of numbers, find the largest and smallest numbers without using:
// - Math.max()
// - Math.min()
// - sort()


// console.log(numbers.length);
// console.log(numbers[0])
// console.log(numbers)
// console.log(numbers[numbers.length - 1]);
// console.log(numbers[numbers.length])

//traversal
// for(let i = 0; i < numbers.length; i++){
//     console.log(i)
// }



// for(const number of numbers){
//     console.log(number)
// }


//Approach 1 - Sorting
// function findMinMax(numbers){
//     const sorted = [...numbers].sort((a,b)=>a-b);
//     // console.log(sorted)
//     return {
//         largest: sorted[sorted.length - 1],
//         smallest: sorted[0]
//     }
// }

// const numbers = [34, 276, 78, 98, 100];
// console.log(findMinMax(numbers))

// we dont need sorting beacuse because the business only needs two values  and its time complexity is 0(nlogn) and also it takes extra memory 0(n) for the copied arrays also it has mutation rosk as direct sort changes the original array


//Approach 2 - Two separate traversel
// function findlargest(numbers){
//     let largest = numbers[0]

//     for(let i=1; i<numbers.length; i++){
//         if(numbers[i] > largest){
//             largest=numbers[i]
//         }
//     }

//     return largest;
// }

// function findSmallest(numbers){
//     let smallest = numbers[0]

//     for(let i=1; i<numbers.length; i++){
//         if(numbers[i] < smallest){
//             smallest=numbers[i]
//         }
//     }

//     return smallest;
// }

// const numbers = [34, 36, 78, 89, 10, 90];

// const result = {
//     largest: findlargest(numbers),
//     smallest: findSmallest(numbers)
// }

// console.log(result)

//this solution is already much better than sorting , however we can aboid traversing the array twice




//Single traversel-optimal standard approach
// function findMinMax(numbers){
//     if(numbers.length === 0){
//         return null
//     }

//     let largest = numbers[0]
//     let smallest = numbers[0]

//     for(let i=1; i<numbers.length; i++){
//         const current = numbers[i]

//         if(current>largest){
//             largest = current
//         }

//         if(current<smallest){
//             smallest=current
//         }
//     }

//     return {
//         largest,
//         smallest
//     }
// }

// const numbers = [23, 34, 65, 78, 90];
// console.log(findMinMax(numbers))



//using reduce
function findminmax(numbers){
    if(numbers.length === 0){
        return null
    }

    return numbers.reduce((result, current)=>{
        if(current > result.largest){
            result.largest = current
        }
    })
}