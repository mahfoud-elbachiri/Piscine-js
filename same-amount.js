function sameAmount(str, r1, r2) {
    var re1 = new RegExp(r1.source, r1.flags + "g");
    var re2 = new RegExp(r2.source, r2.flags + "g");
    let s = str.match(re1)
    let f = str.match(re2)

    if (s && f){
        return true
    }

    return false

}
const data = `qqqqqqq q qqqqqqqfsqqqqq q qq  qw w wq wqw  wqw
 ijnjjnfapsdbjnkfsdiqw klfsdjn fs fsdnjnkfsdjnk sfdjn fsp fd`

console.log(sameAmount(data, /q /, /qqqqqqq/))