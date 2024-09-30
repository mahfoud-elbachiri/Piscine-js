function words(str){
    
    return str.split(' ')
}

function sentence(str){

    return str.join(" ")
}

function yell(str){

    return str.toUpperCase()
}
function whisper(str){

    return '*' + str.toLowerCase() + '*'
}

function capitalize(str){

   str = str.charAt(0).toUpperCase()
    return str 
}

console.log(words("salam cv hani"))
console.log(sentence(['salam', 'hani', 'cv']))
console.log(yell('salam'))
console.log(whisper('SALAM'))
console.log(capitalize('salam'))