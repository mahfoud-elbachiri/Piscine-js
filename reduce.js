
function fold(arr, func, accum = 0) {
    let res = 0
    for (let i = 0; i < arr.length; i++) {
        res +=  func(arr[i], i, arr, accum )   
    }
    return res
}



function foldRight(arr, func, accum = 0) {
    let res = 0
    for (let i = arr.length; i > 0; i--) {
        res +=  func(arr[i], i, arr, accum )   
    }
    return res
}