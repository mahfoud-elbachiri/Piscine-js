function debounce(func, wait) {
    setTimeout(() => {
    func()
    }, wait);
}



function opDebounce(func, wait, leading = false ) {
   if(leading){
    func()
   }else( setTimeout(() => {
        func()
    }, wait)) 
}

/* 

function t() {
    console.log('weeeeee');
    
}
    
opDebounce(t, 1000, false)
 */
