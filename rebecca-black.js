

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
    let x = new Date(date)
    x.setFullYear(x.getFullYear(  x.getMonth(),  x.getDay()) +1  )
    if (x.getDate() === 31){
        return true
    } 
    return false
}


console.log(isLastDayOfMonth(new Date('2020-12-31')));