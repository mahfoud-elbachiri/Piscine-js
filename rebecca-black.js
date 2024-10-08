

function isFriday(date) {
    let x = date.getDay()
    return x == 5 ? true : false
}



function isWeekend(date) {
    let x = date.getDay()
    console.log(x);
    return x == 6 || x == 0 ? true : false
}




function isLeapYear(date) {

    if (((date.getFullYear() % 4 == 0) && (date.getFullYear() % 100 != 0)) || (date.getFullYear() % 400 == 0)) {

        return true
    }


    return false
}


function isLastDayOfMonth(date) {
    let today = new Date(date)
    let tomorrow = new Date(date)
    tomorrow.setDate(today.getDate()+1)

    if (tomorrow.getDate() === 1){
        return true
    }  
    return false
}

