
function longWords(arr) {
    return arr.every(curr =>{
        if (typeof curr === 'string' && curr.length > 4) {
            return true
        }
        return false    
    })
}


function oneLongWord(arr) {
    return arr.some(curr =>{
        if (typeof curr === 'string' && curr.length > 9) {
            return true
        }
        return false    
    })
}


function noLongWords(arr) {
    return arr.every(curr =>{
        if (typeof curr !== 'string' || curr.length < 6) {
            return true
        }
        return false    
    })
}


