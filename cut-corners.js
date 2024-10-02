function round(v) {
    let sign = 1
    let count = 0

    if (v < 0) {
        sign = -1
        v *= sign
    }

    while (v >= 1) {
        v--
        count++
    }
    if (v >= 0.5) {
        return (count + 1) * sign
    }
    return count * sign

}

function floor(v) {
    let sign = 1
    let count = 0
    let check = false
    if (v < 0) {
        sign = -1
        v *= sign
        check = true
    }

    while (v >= 1) {
        v--
        count++
    }
    if (check) {
        return (count + 1) * sign
    }
    return count * sign

} 
function trunc(v) {
    let sign = 1
    let count = 0
    let check = false
    if (v < 0) {
        sign = -1
        v *= sign
        check = true
    }

    while (v >= 1) {
        v--
        count++
    }
    
    return count * sign

} 
function ceil(v) {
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

    while (v >= 1) {
        v--
        count++
    }
    if (!check) {
        return (count + 1) * sign
    }
    return count * sign

} 
/* 
const nums = [3.7, -3.7, 3.1, -3.1, 0]
console.log(nums.map(round))
console.log(nums.map(floor))
console.log(nums.map(trunc))
console.log(nums.map(ceil)) */