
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

function reduce(arr, func, accum = 0) {
    if (arr.length < 2) {
        throw('Error')
    }
    for (let i = 0; i < arr.length; i++) {
        accum =  fold(arr[i], func, accum = arr[i])   
    }
    return accum
}


function reduceRight(arr, func, accum = arr.length-1  ) {
    for (let i = arr.length-1; i >= 0; i--) {
        accum =  func(accum, arr[i])   

    }
    return accum
}