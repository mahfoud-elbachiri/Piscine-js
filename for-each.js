/* const arr = [1, 2, 3, 4, 5, Math.random(), 7, 10, -10, 20, -95]

console.log(forEach(arr, )); */

function forEach(arr, func) {
   
    for (let i = 0; i < arr.length; i++) {
            func(arr[i], i, arr)        
    }
}