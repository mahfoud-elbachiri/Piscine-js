/* const { length } = await run({ step: 5, start: 0, end: 4, duration: 50 })
  return eq(length, 1) */

function interpolation(obj = { step, start, end, callback, duration }) {
    let count = 0
    let invocation = obj.duration / obj.step
    let x = obj.start
    let y = obj.duration / obj.step // 50 / 5 = 10

    let move = (obj.end - obj.start) / obj.step 

    let timerId = setInterval(() => {
        
        count++
        
        if (count === obj.step) {
            clearInterval(timerId)
        }

        obj.callback([x, y])

        x += move
        y += obj.duration / obj.step

    }, invocation)

     

}

/* interpolation() */
/* 
invocation = duration / step
x = end / step
y = duration / step

step = 5
start = 0
end = 1
duration = 10

   t
   |
10 |_______________. <- execute callback([0.8, 10])
   |               |
   |               |
 8 |___________.   |
   |           |   |
   |           |   |
 6 |_______.   |   |
   |       |   |   |
   |       |   |   |
 4 |___.   |   |   |
   |   |   |   |   |
   |   |   |   |   |
 2 .   |   |   |   |
   |   |   |   |   |
   |___|___|___|___|___d
   0  0.2 0.4 0.6 0.8 */
