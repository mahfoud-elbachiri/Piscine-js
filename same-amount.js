function sameAmount(str, r1, r2) {
    let s = str.match(r1)
    let f = str.match(r1)

    if (s && f){
        return true
    }

    return false

}
