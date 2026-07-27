// let num1 = 20;
// let num2 = 10;
// let operator = "+";
// switch (operator) {
//     case "+" :
//         console.log(num1 + num2);
//         break
//         case "-" :
//         console.log(num1 - num2);
//         break
//         case "*" :
//         console.log(num1 / num2);
//         break
//         case "/" :
//             if(num2 !== 0)

//         console.log(num1 / num2);
    
//         else
//             console.log("cannot divide by zero")
//         break
//         default :
//         console.log("invalid option")
// }


// let str = "level"
// let isPalidrone = true
// for (let i = 0; i< str.length/2; i++){
//     if( str[i] !== str[str.length -1 -i])
//     {
//         isPalidrone = false
//         break
//     }

// }
// if(isPalidrone){
//     console.log("palidrome")
// }
// else{
//     console.log("not palidrome")
// }

let arr = [10, 5, 8, 2, 15];

let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
        smallest = arr[i];
    }
}

let secondSmallest = Infinity;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > smallest && arr[i] < secondSmallest) {
        secondSmallest = arr[i];
    }
}

console.log("Second Smallest:", secondSmallest);