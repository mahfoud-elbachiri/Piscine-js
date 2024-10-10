
function adder(arr, opt = 0) {
  
    return  arr.reduce(
        (accum , current) => accum + current, opt
         
    )    
}

function sumOrMul(arr, opt = 0) {
    return  arr.reduce(

        (accum , current) => {
            if (current % 2 == 0){
            return    accum * current
            }else{
            return    accum + current
            }
        }, opt
        
    )

}


function funcExec(arrF, opt = 0) {
    return arrF.reduce(
        (accum, currentF) =>{
            return currentF(accum)
        } , opt
    )
}

