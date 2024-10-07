function isValid(date) {
    if (date instanceof Date || !isNaN(date)) {

        return true
    }
    return false
}



function isAfter(date1, date2) {

    if (isValid(date1) && isValid(date2) && (date1 > date2)) {
        return true
    }

    return false

}


function isBefore(date1, date2) {
    if (isValid(date1) && isValid(date2) && (date1 > date2)) {
        return false
    }
    return true
}

function isFuture(date1) {
    if (isValid(date1) && (Date.now() > date1)) {
        return false
    }
    return true
}

function isPast(date1) {
    if (isValid(date1) && (Date.now() < date1)) {
        return false
    }
    return true
}

console.log( isValid(Date.now()));