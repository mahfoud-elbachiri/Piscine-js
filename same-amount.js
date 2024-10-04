function sameAmount(str, r1, r2) {
    let re1 = new RegExp(r1, "g");
    let re2 = new RegExp(r2, "g");
    
    let s = str.match(re1)
    let f = str.match(re2)
    
    if (s != null && f  != null){
        return true
    }

    return false

}
