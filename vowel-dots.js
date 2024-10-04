var vowels = /([AEIOUaeiou])/g
function vowelDots(str){
   
    
    let s = str.replace(vowels, "$1.")

    return s
}
