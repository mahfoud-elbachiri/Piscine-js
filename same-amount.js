function sameAmount(str, r1, r2) {
    let re1 = new RegExp(r1, "g");
    let re2 = new RegExp(r2, "g");
    
    let s = str.match(re1)
    let f = str.match(re2)
    
    if (s == null || f == null){
        return false
    }
    if (s.length == f.length){
        return true
    }

    return false

}
/* const data = `qqqqqqq q qqqqqqqfsqqqqq q qq  qw w wq wqw  wqw
 ijnjjnfapsdbjnkfsdiqw klfsdjn fs fsdnjnkfsdjnk sfdjn fsp fd`

console.log(!sameAmount(data, /h/, /w/)) */