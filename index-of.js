function indexOf(arr, v, o){
   let x
    if (o > 0){
        x = o
   }
    
   for (x = 0; x < arr.length; x++){
    if (arr[x] == v )
        return x
    }

    return -1
}


function lastIndexOf(arr, v){
     
    for (let x = arr.length; x >= 0; x--){
     if (arr[x] == v )
         return x
     }
 
     return -1
 }

 function includes(arr, v){
   
     
    for (x = 0; x < arr.length; x++){
     if (arr[x] == v )
         return true
     }
 
     return false
 }
let arr = [10, 2, 3, 4, 5, 4, 3, 11]
console.log(includes(arr, 15))