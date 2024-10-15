
function invert(obj) {
    var res = {}
    Object.keys(obj).forEach(key =>{
        res[obj[key]] = key
    })
    return res
}

