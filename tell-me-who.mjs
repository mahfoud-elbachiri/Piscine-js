import { argv } from 'node:process'
import { readdir } from 'node:fs/promises'

let path = argv[2]

console.log(path);

let files = await readdir(path)
for (let f of files) {
    f = f.slice(0, f.length - 5)
    f = f.split('_')
    let hold = [f[1], f[0]].sort()
    hold = hold.join(' ')
   
    console.log(hold);
}