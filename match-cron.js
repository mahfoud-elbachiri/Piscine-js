function matchCron(cron, date) {
    let crons = cron.split('')
    let min = date.getMinutes()
    let hour = date.getHours()
    let month = date.getMonth()
    let weekday = date.getDay()
    let monthDay = date.getDate()
    let x = crons.filter(function (str) {
        return /\S/.test(str);
    });

    if (x[0] == '*') {
        x[0] = min

    }

    if (x[1] == '*') {
        x[1] = hour
    }

    if (x[2] == '*') {
        x[2] = monthDay
    }

    if (x[3] == '*') {
        x[3] = month
    }

    if (x[4] == '*') {
        x[4] = weekday
    }
    if (x[0] != min || x[1] != hour || x[2] != monthDay || x[3]-1 != month || x[4] != weekday) {
        return false
    }

    return true


}

/* 
console.log( matchCron('* * * 2 *', new Date('2021-02-01 00:00:00'))); */