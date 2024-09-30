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
    str = str.toUpperCase()
   
    return str.charAt(0).toUpperCase() + str.slice(1)
}

