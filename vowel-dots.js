function vowelDots(str){
    let vowels = /([aeiou])/g
    
    
    let s = str.replace(vowels, "$1.")

    return s
}
