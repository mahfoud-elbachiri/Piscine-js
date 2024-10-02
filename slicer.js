function slice(arr, s, e){
    let i = 0
    var hold = ''
    if (s > 0){
        i = s
    }
        
    let E = arr.length
        
    if (e > 0){
        E = e
    }
    if (e > arr.length){
        E = arr.length
    }
            
if (typeof arr == 'string'){

    for (i ; i < E; i++){   
        hold +=  arr[i]
    }
    return hold
}else{
    let hold = []
    for (i ; i < E; i++){   
        hold.push(arr[i])
    }


    return hold
}
    return arr
}

console.log(slice([1, 2, 3, 4, 5, 6], 2, 7))