function flow(arr) {
    return (...args) => {
        let x = arr[0](...args)
        for (let i = 1; i < arr.length; i++) {
            x = arr[i](x)            
        }

        return x         
    }
}
