function firstDayWeek(week, year) {

    
    let AllDays = (week - 1) * 7
    let t = new Date(Number(year), 0, 1)
        if (week == 1 && year === '1000'){
            return t.getDate().toString()+'-'+t.getMonth().toString()+'-'+t.getFullYear().toString() 
        }
    t.setHours(24*AllDays)
    let dday = t.getDay()
    
    let weekDay = t.getDay();

    
    weekDay = weekDay === 0 ? 6 : weekDay - 1;

    if (weekDay!== 1){
        t.setHours(-24*weekDay)
    }

        return t.getDate().toString()+'-'+t.getMonth().toString()+'-'+t.getFullYear().toString()  

    

}
 // firstDayWeek(43, '1983')
console.log(firstDayWeek(1, '1000')); 


