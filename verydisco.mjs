import { argv } from 'node:process'

var x = argv[2]
let hold = ''
let res = []

if (x.includes(' ')) {
    var arr = x.split(' ')

    for (var val of arr) {
        let mid = Math.ciel(val.length / 2)

        let a = val.slice(0, mid)
        let b = val.slice(mid)
        hold = b + a

        res.push(hold)
        hold = ''
    }
    var d = res.join(' ')

    console.log(d);

} else {

    let a = ''
    let b = ''
    let mid = Math.round(x.length / 2)
    for (let i = 0; i < mid; i++) {
        a += x[i]
    }
    for (let i = mid; i < x.length; i++) {
        b += x[i]
    }
    hold = b + a
    console.log(hold);

}

/* console.log(hold);

// deNo si omeawes
 
// awes ome
// omeawes */