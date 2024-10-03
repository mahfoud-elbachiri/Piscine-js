function reverse(arr){
    if (typeof arr == "object"){
        let hold = []
        for (let i = arr.length-1; i >= 0; i--){
            hold.push(arr[i])
        }
        return hold
    }else{
        let hold = ""
        for (let i = arr.length -1 ; i >= 0; i--){
            hold += arr[i]
        }
        return hold
    }
}
