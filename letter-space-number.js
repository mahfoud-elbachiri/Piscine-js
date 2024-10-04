function letterSpaceNumber(str){
    let regex = /([a-zA-Z])( )(\d{1})(?!\w)/g
    const found = str.match(regex)
    return found
}
