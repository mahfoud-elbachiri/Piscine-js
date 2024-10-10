let arr = [3, 10, 26, 0] 


function fold(arr, func, accum) {
    let res = 0
    for (let i = 0; i < arr.length; i++) {
        res +=  func(arr[i], i, arr, accum )   
    }
    return res
}