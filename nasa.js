function nasa(N){
    if (N<0){
        N = -N
    }
    let hold = ""
    for(let i = 1; i <= N; i++){
       
        if((i % 3 == 0) && (i % 5 == 0)) {
            hold += "NASA" + ' ' 
            continue
        }
        if(i % 3 == 0) {
            hold += "NA" + ' ' 
            continue
        }else if(i % 5 == 0) {
            hold += "SA" + ' ' 
            continue
        }
        hold += i + ' '

    }
    hold = hold.substring(0, hold.length - 1)
    
    return hold
}

