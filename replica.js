function replica(...obj) {

    let isObj = (val) => typeof val === 'object' && val !== null && !Array.isArray(val)

    let merge = (target, src) => {

        for (let [key, value] of Object.entries(src)) {
            
            if (value instanceof RegExp) {
            
                target[key] = new RegExp(value)
            
            } else if (isObj(val)) {
                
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

const target = { a: 1, b: { x: 10 } };
const source1 = { b: { y: 20 }, c: 3 };
const source2 = { d: 4, b: { z: 30 } };

const result = replica(target, source1, source2);
console.log(result);