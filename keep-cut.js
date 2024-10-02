function cutFirst(str){
    let hold = ''
    for (let i = 2; i < str.length; i++){
        hold += str[i]
    }
    return hold
}

function cutLast(str){
    let hold = ''
    for (let i = 0; i < str.length-2; i++){
        hold += str[i]
    }

    return hold

}

function cutFirstLast(str){
  let res
  res = cutFirst(str)

    return cutLast(res)

}

function keepFirst(str){
    if (str.length > 1){

        return  str[0] + str[1] 
    } else{
        return  str[0]
    }
}

  function keepLast(str){
    if (str.length > 1){

        return  str[str.length-2] + str[str.length-1]
    }else{

        return  str[0]
    }

}

function keepFirstLast(str){
    let res
    res = keepFirst(str)
  
      return res += keepLast(str)
  
}

/* console.log(keepFirstLast('abcdef')) */