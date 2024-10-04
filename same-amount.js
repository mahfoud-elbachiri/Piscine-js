function sameAmount(str, r1, r2) {
    let re1 = new RegExp(r1.source, r1.flags + "gm");
    let re2 = new RegExp(r2.source, r2.flags + "gm");
    let s = str.match(re1)
    let f = str.match(re2)

    if (s && f){
        return true
    }

    return false

}
