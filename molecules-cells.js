
function DNA(str){
    let hold = "" 
   

    for (var i = 0; i < str.length; i++) {
        if (str[i] == "G"){
            hold += "C"
        }
        if (str[i] == "C"){
            hold += "G"
        }
        if (str[i] == "U"){
            hold += "A"
        }
        if (str[i] == "A"){
            hold += "T"
        }
    }

    return hold
    
}

function RNA(str){
    let hold = "" 
    for (var i = 0; i < str.length; i++) {
        if (str[i] == "G"){
            hold += "C"
        }
        if (str[i] == "C"){
            hold += "G"
        }
        if (str[i] == "T"){
            hold += "A"
        }
        if (str[i] == "A"){
            hold += "U"
        }
    }

    return hold
    
}

console.info(RNA(DNA('AUCG')))