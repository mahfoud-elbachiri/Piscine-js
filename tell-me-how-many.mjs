import { readdir } from 'node:fs/promises'
import { argv } from 'node:process'

if (argv.length > 2) {
    
    var path = argv[2]
}else{
    var path = argv[1]

}

let a = path.split('/')
let p = ''

for (let i = 0; i < a.length-1; i++) {
    p+= a[i] + '/'
}


let y =  await readdir(p)

console.log(y.length);
