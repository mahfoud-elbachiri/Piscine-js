function slice(arr, s, e){
    let i = 0
    var hold = ''
    let E = arr.length
   
    if (s > 0){
        i = s
    }else if (s < 0){
       i = arr.length + s 
    }
        
        
    if (e > 0){
        E = e
    }else if (e < 0){
        E = arr.length + e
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

console.log(slice('abcdef', 0, -2))