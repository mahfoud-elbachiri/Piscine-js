function multiply(a , b){
    if (a == 0 || b == 0) {
        return 0   
    }
    let Bbool = false
    let Abool = false
    if (a < 0){
        a = -a
        Abool = true
    }
    if (b < 0){
        b = -b
        Bbool = true
    }
    let x = 0 
    while (a > 0){
        x += b
        a--
    }
    if ((Bbool && !Abool) || (!Bbool && Abool)) {

        return -x
    }
    return x
}

function divide(a , b){

    if (a == 0 || b == 0) {
        return 0   
    }
    let x = 0
    let c = 0
    let Bbool = false
    let Abool = false
    if (a < 0){
        a = -a
        Abool = true
    }
    if (b < 0){
        b = -b
        Bbool = true
    }
    
    if (a > b){
        while (x < a){
            x += b
            c++
        }
        
        if  (multiply(c,b) == a) {

            if((Bbool && !Abool) || (!Bbool && Abool)) {

                return -c
            }

            return c 
            
        }else{
            if ((Bbool && !Abool) || (!Bbool && Abool)) {

                return -c + 1
            }
            return c - 1
        }

    }else{
        while (x < b){
            x += a
            c++

        }
        if (multiply(c,a) == b){

            return c
        }else{
            return c -1 
        }
    }

}

function modulo(a , b){
    let x = divide(a,b)
    let v = multiply(x,b)
    let z = a  - v

    return z

}

// console.log(multiply(34, 78))
