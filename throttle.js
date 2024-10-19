


function throttle(fn, delay) {

    let check = true
    return (...arg) => {

        //console.log(check, '1');
        if (check) {
            //console.log(check, '2');

            check = false
            fn(...arg)
            setTimeout(() => {
                // console.log(check, '3');
                check = true
            }, delay)
        }


    }
}




function opThrottle(fn, delay, option = { leading: true, trailing: true }) {

    let iWait = false
    let lastArg

    return (...arg) => {

        //console.log(check, '1');
        if (!option.trailing && !option.leading) {
            return


        } else if (option.leading && option.trailing) {

            if (iWait) {

                lastArg = arg
                setTimeout(() => {
                    if (lastArg) {
                        fn(...lastArg)
                    }
                    iWait = false
                }, delay)
            } else {
                fn(...arg)
                iWait = true
            }
        } else if (!option.leading && option.trailing) {
            lastArg = arg
            if (!iWait) {

                iWait = true
                setTimeout(() => {
                    if (lastArg) {
                        fn(...lastArg)
                    }
                    iWait = false
                }, delay)
            }
        } else {
           
            if (iWait) {

                fn(...arg)

                iWait = false
                setTimeout(() => {

                    iWait = true
                }, delay)
            }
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