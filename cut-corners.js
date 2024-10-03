function round(v) {
    let sign = 1
    let x = 0 
    let c = 0

    let count = 0

    if (v < 0) {
        sign = -1
        v *= sign
    }
 
    [x, c] = salam(v , count)
    if (x >= 0.5) {
        return (c + 1) * sign
    }
    return c * sign
}

function floor(v) {
    let x = 0 
    let c = 0
    let sign = 1
    let count = 0
    let check = false
    if (v < 0) {
        sign = -1
        v *= sign
        check = true
    }
    [x, c] = salam(v , count)
    
    if (check) {
        return (c + 1) * sign
    }
    return c * sign

} 
function trunc(v) {
    let x = 0 
    let c = 0
    let sign = 1
    let count = 0
    let check = false
    if (v < 0) {
        sign = -1
        v *= sign
        check = true
    }

    [x, c] = salam(v , count)
    
    return c * sign

} 
function ceil(v) {
    let x = 0 
    let c = 0
    let sign = 1
    let count = 0
    let check = false
    if (v == 0){
        return 0
    }
    if (v < 0) {
        sign = -1
        v *= sign
        check = true
    }
    [x, c] = salam(v , count)
    if (!check) {
        return (c + 1) * sign
    }
    return c * sign

} 

function salam(v, count){

    while(v >= 1){   
    if (v >= 10000000000000){
        v -= 10000000000000
        count += 10000000000000
    }
    if (v >= 1000000000000){
        v -= 1000000000000
        count += 1000000000000
    }
    if (v >= 100000000000){
        v -= 100000000000
        count += 100000000000
    }
    if (v >= 10000000000){
        v -= 10000000000
        count += 10000000000
    }
    if (v >= 1000000000){
        v -= 1000000000
        count += 1000000000
    }
    if (v >= 100000000){
        v -= 100000000
        count += 100000000
    }
    if (v >= 10000000){
        v -= 10000000
        count += 10000000
    }
    if (v >= 1000000){
        v -= 1000000
        count += 1000000
    }
    if (v >= 100000){
        v -= 100000
        count += 100000
    }
    if (v >= 10000){
        v -= 10000
        count += 10000
    }
    if (v >= 1000){
        v -= 1000
        count += 1000
    }
    if (v >= 100){
        v -= 100
        count += 100
    }
    if (v >= 10){
        v -= 10
        count += 10
    }
    if (v >= 1){
        v -= 1
        count += 1
    }
}
 
    return [v , count]
}

/* const nums = [356555555555555555555.7, -3.7, 3.1, -3.1]
console.log(nums.map(round))
console.log(nums.map(floor))
console.log(nums.map(trunc))
console.log(nums.map(ceil)) */