function indexOf(arr, v){

   for (let x = 0; x < arr.length; x++){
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
   
     
    for (let x = 0; x < arr.length; x++){
     if (arr[x] == v )
         return true
     }
 
     return false
 }
