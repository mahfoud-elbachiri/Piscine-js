function letterSpaceNumber(str){
   let res = []
   let regex = /([a-zA-Z])( )(\d{1})(?!\w)/g
   found = str.match(regex)
    if (typeof found == null){
        return found
    }
    return res
}

