const o ={ d: 10, f: 2, Δv: 100 }

function getAcceleration(o){
    if (o.f != null && o.m != null){
        a = o.f / o.m
        return a
    }else if (o.Δv != null && o.Δt != null){
        a = o.Δv / o.Δt
       
        return a
    }else  if (o.f != null && o.m != null){
        a = o.f / o.m
        
        return a
    }else if (o.d != null && o.t != null){
        a = (2 *o.d) / Math.pow(o.t, 2)
        
        return a
    }
        return "impossible"  
}
