import { argv } from 'node:process'
import { readdir } from 'node:fs/promises'

let path = argv[2]

console.log(path);
let res = []
let files = await readdir(path)
for (let f of files) {
    f = f.slice(0, f.length - 5)
    f = f.split('_')
    let hold = [f[1], f[0]]
    hold = hold.join(' ')
    res.push(hold)
    }
res .sort()
for (const name of res) {
    
    console.log(name);
}