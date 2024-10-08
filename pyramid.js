function pyramid(str, num) {
    let depth = 1
    let count
    let x = 1
    let res = ''
    for (let i = 1; i < num; i++) {
        depth += 2
    }

    return Math.floor(depth/2)
}

console.info(pyramid('*', 5))