function triangle(str, num) {

    let res = ''
    for (let i = 1; i <= num; i++) {


        for (let j = 0; j < i; j++) {

            res += str
        }
        res += "\n"


    }
    res = res.substring(0, res.length - 1)
    

    return res
    

}

console.log(triangle('#', 4))

