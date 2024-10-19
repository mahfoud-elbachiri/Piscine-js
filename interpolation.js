function interpolation(obj = { step: 0, start: 0, end: 0, callback: fn(), duration: 0 }) {
    let x = 0
    let y = obj.duration / obj.step
   
    timer = obj.duration / obj.step


    setInterval(fn[x, y], timer)

    x = obj.end / obj.dr
   
}

/* 
interpolation()
 */