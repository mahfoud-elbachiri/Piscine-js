
const firstDayWeek = (week, year) => {

    const Fdate = new Date(year, 0, 1);

    if (week === 1) {
        return format(Fdate.getDate(), Fdate.getMonth() + 1, Fdate.getFullYear());
    }
    const AllDays = (week - 1) * 7;
    const firstDay = new Date(Fdate.setHours(24 * AllDays));
    
    let wD = firstDay.getDay();
    wD = wD === 0 ? 6 : wD - 1;

    if (wD !== 1) {
        firstDay.setHours(-24 * wD)
    }
    
    const day = firstDay.getDate();
    const month = firstDay.getMonth() + 1;
    return format(day, month, year);
}

const format = (day, month, year) => `${day.toString().padStart(2, '0')}-${month.toString().padStart(2, '0')}-${year}`;
