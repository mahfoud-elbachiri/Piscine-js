function letterSpaceNumber(str){
   let res = []
   let regex = /([a-zA-Z])( )(\d{1})(?!\w)/g

   const found = str.match(regex)

    if ( found != null){
        return found
    }

    return res
    
}

console.log(letterSpaceNumber('He is 8 or 9 years old, not 10.'))