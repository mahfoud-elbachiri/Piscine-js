function firstDayWeek(week, year) {


    let AllDays = (week - 1) * 7
    let t = new Date(Number(year), 0, 1)
    if (week == 1 && year === '1000') {
        let day = t.getDate().toString()
        t.setMonth(t.getMonth() + 1)
        let month = t.getMonth()
        month = t.getMonth().toString()
        return day.padStart(2, '0') + '-' + month.padStart(2, '0') + '-' + year
    }
    t.setHours(24 * AllDays)
    let dday = t.getDay()

    let weekDay = t.getDay();


    weekDay = weekDay === 0 ? 6 : weekDay - 1;

    if (weekDay !== 1) {
        t.setHours(-24 * weekDay)
    }

    let day = t.getDate().toString()
    t.setMonth(t.getMonth() + 1)
    let month = t.getMonth()
    month = t.getMonth().toString()
    return day.padStart(2, '0') + '-' + month.padStart(2, '0') + '-' + year


}




// firstDayWeek(43, '1983')
console.log(firstDayWeek(1, '1000'));


