function retry(count, callback) {
    let err = 0


    return async (...arg) => {

        while (err <= count) {

            try {

                return await callback(...arg)

            } catch (error) {


                if (err == count) {

                    throw error
                }
                err++
            }

        }
    }
}



function timeout(delay, callback) {
    return async (...arg) => {
        
        let a = new Promise((resolve, reject) => {
            setTimeout(() => {

                resolve('me')
            },delay)
        })


        let x = Promise.resolve(callback(...arg))


        const p = await Promise.race([a, x])
        if (p == 'me'){
            throw new Error('timeout')
        }

        return p


      
    }
}