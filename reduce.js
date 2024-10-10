
function fold(arr, func, accum ) {
    
    for (let i = 0; i < arr.length; i++) {
        accum =  func(accum,  arr[i])   
    }
    return accum
}



function foldRight(arr, func, accum  ) {
    for (let i = arr.length-1; i >= 0; i--) {
        accum =  func(accum, arr[i])   

    }
    return accum
}

function reduce(arr, func, accum ) {
    if (arr.length < 1) {
        throw new ('Error')
    }
    accum = arr[0]
    for (let i = 1 ; i < arr.length ; i++) {
        accum =  fold(arr[i], func, accum = arr[i])   
    }
    return accum
}

function reduceRight(arr, func, accum = arr[arr.length-1]) {
    if (arr.length < 1) {
        throw new ('Error')
    }
    for (let i = 0; i < arr.length; i++) {
        accum =  fold(arr[i], func, accum = arr[arr.length-1])   
    }
    return accum
}
