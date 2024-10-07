



function addWeek(date) {
    const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'secondMonday', 'secondTuesday', 'secondWednesday', 'secondThursday', 'secondFriday', 'secondSaturday', 'secondSunday']


    const epoch = new Date('0001-01-01')

    let x = ((date - epoch) / (24 * 60 * 60 * 1000))

    let i = Math.round(x % 14)

    return week[i]
}


function timeTravel(obj) {

    let newDate = new Date(obj.date)
    newDate.setHours(obj.hour)
    newDate.setMinutes(obj.minute)
    newDate.setSeconds(obj.second)
    return newDate.toUTCString()
}

