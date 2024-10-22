import { argv } from 'node:process'
import { readFile } from 'node:fs/promises'

let file = argv[2]
try {

    let content = readFile(file, { encoding: 'utf8' })
    let hold = ''
let res = []

if (await  content.includes(' ')) {
    var arr = content.split(' ')

    for (var val of arr) {
        let mid = Math.ceil(val.length / 2)

        let a = val.slice(0, mid)
        let b = val.slice(mid)
        hold = b + a

        res.push(hold)
        hold = ''
    }
    var d = res.join(' ')

    console.log(d);

}  else {

    let a = ''
    let b = ''
    let mid = Math.round(x.length / 2)
    for (let i = 0; i < mid; i++) {
        a += content[i]
    }
    for (let i = mid; i < content.length; i++) {
        b += content[i]
    }
    hold = b + a
    console.log(hold);
    

}


    console.log(await content);

} catch (error) {
    console.error(error);
}




