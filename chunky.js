function chunk(arr, sep){
    if (sep <= 1){
        return arr
    }

    let hold = []
    let holdAll = []
    
    let c = sep

    for (let i= 0; i < arr.length; i++){
        if (c > 0){
            hold.push(arr[i])
            c--
        }

        if (c == 0){
            holdAll.push(hold)
            hold = []
            c = sep
        }
        
    }
    if (hold != ""){
        holdAll.push(hold)
    }

    return holdAll
    
}

console.log(chunk(['a', 'b', 'c', 'd'], 3))