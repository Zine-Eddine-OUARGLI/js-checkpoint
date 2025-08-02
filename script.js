
//normally, one would make a check before returning to see if the user input a proper value
//in our case, since I'll be using console.log(), I'll be inputing proper test values, so no need to do that
function reverseString(str){
    return "The reversed string is: " + str.split("").reverse().join("");
}

function stringCharacterCount(str){
    return "The character count of this sentence is: " + str.length;
}

function capitalLetter(str){
    return "This sentence with the first letter as capital letter is: " + str.charAt(0).toUpperCase() + str.slice(1);
}

/* this is done in one function, returns an array that has
the min as the first element and the max as the second element
*/
function minMax(arr){
    return "The new array containing the min and max is: "+ [Math.min(...arr), Math.max(...arr)];
}

function minFind(arr){
    return "The minimum number in the array is: " + Math.min(...arr);
}
function maxFind(arr){
    return "The maximum number in the array is: " + Math.max(...arr);
}

function arraySum(arr){
    let sum = 0;
    arr.forEach(item =>{
        sum += item;
    });
    return "The sum of the elements of the array is: " +sum;
}

function arrayFilter(arr){
    let result = [];
    let i = 0;
    arr.forEach(item =>{
        if (Number.isInteger(item)){
            result[i] = item;
            i += 1;
        }
    });
    return "The array after filtering out any element that's not a number is: " + result;
}

function factorial(num){
    let fact = 1;
    for(let i = 1; i<=num; i++){
        fact *= i;
    }
    return "The factiorial of " + num + " is: " + fact;
}

function primeCheck(num){
    for(let i=2; i<num; i++){
        if(num % i === 0) return(num + " is not a prime number");
    }
    return(num + " is a prime number");
}

function fibonacciSequence(num){
    let firstPrevious = 1;
    let secondPrevious = 0;
    for(let i=2;i<=num;i++){
        let current = firstPrevious + secondPrevious;
        secondPrevious = firstPrevious;
        firstPrevious = current;
    }
    return "The " + num +"th term of the Fibonacci Sequence is:  " + firstPrevious;
}


console.log(reverseString("Hello World"));
console.log(stringCharacterCount("Hello World"));
console.log(capitalLetter("hello World"));
console.log(minMax([1,4,6,9,5,19,3]))
console.log(minFind([1,4,6,9,5,19,3]))
console.log(maxFind([1,4,6,9,5,19,3]));
console.log(arraySum([1,4,6,9]));
console.log(arrayFilter(["word","number","1",1,5,3,"letter",13]));
console.log(factorial(8));
console.log(primeCheck(7));
console.log(primeCheck(6));
console.log(fibonacciSequence(8));
console.log(fibonacciSequence(28));


