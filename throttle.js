


function throttle(fn, delay) {
    
    let check = true
    return (...arg) => {

        //console.log(check, '1');
        if (check) {
            //console.log(check, '2');
            
            //check = false
            fn(...arg)
             setTimeout( () => {
               // console.log(check, '3');
               check = true
            },delay)
        }
        

    }
}

/* 
function Display() {
    console.log('1');

}


let c = throttle(Display, 2000)

c()
c()
c()

 */



  

/*  var c = 0;
function counter() {
    return function() {
      c++
    }
  }
  var count = counter();
  count();
  count();
  count();


  console.log(c);
   */