function matchCron(cron, date) {    

    let min = date.getMinutes()
    let hour = date.getHours()
    let dayOfMonth = date.getDate() 
    let monthOfYear= date.getMonth()
    let dayOfWeek = date.getDay()

    let arr = cron.split(' ')
    //console.log(arr);
    
    for (const e of arr) {
        //process.stdout.write(e)
        if (e === '*') {

        }else if ( isNaN(e)){   
            return false
        }
    }
    

    if(min != arr[0] && arr[0] != '*'){
        
        return false
    }
    if(hour != arr[1] && arr[1] != '*'){
        return false
    }
    if(dayOfMonth != arr[2] && arr[2] != '*'){
        return false
    }
    if(monthOfYear != arr[3]-1 && arr[3] != '*'){
       // console.log(arr[3]);
        
        return false
    }
    if(dayOfWeek != arr[4] && arr[4] != '*'){
        return false
    }
    return true
}

//console.log(matchCron('* * * 2 *', new Date('2021-02-01 00:00:00')));


//console.log(matchCron('9 * * * *', new Date('2020-05-30 18:09:00')))

/* 
console.log( matchCron('* * * 2 *', new Date('2021-02-01 00:00:00'))); */