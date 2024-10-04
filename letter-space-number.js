function letterSpaceNumber(str){
    let = regex = /([a-zA-Z])( )(\d{1})(?!\w)/gm
    const found = str.match(regex)
    return found
}
/* 
console.log(letterSpaceNumber('example 1, example 20'))
 */