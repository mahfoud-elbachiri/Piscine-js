function replica(...obj) {

    let isObj = (val) => typeof val === 'object' && val !== null && !Array.isArray(val)

    let merge = (target, src) => {

        for (let [key, value] of Object.entries(src)) {
            
            if (value instanceof RegExp) {
            
                target[key] = new RegExp(value)
            
            } else if (isObj(value)) {
                
                target[key] = isObj(target[key]) ? target[key] : {}
               
                merge(target[key], value);
            
            } 
        }
    }

    return obj.reduce((acc, curr) => {
        merge(acc, curr);
        
        return acc;

    }, {})
}

