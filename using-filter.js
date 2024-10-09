

function filterShortStateName(arr) {
  return arr.filter(state => {
    return state.length < 7
  })
}

function filterStartVowel(arr) {
  return arr.filter(state => {
    return state.match(/^[aeiou]/i)
  })

}


function filter5Vowels(arr) {
  return arr.filter((state) => {
    return state.match(/[aeiou]/gi) > 4
  })

}


function OneVowelsCounter(state) {
  let set = []
  let res = []
  for (let i = 0; i < state.length; i++) {
    if (/[aeiou]/i.test(state[i])) {
      set.push(state[i])

    }

  }
  let x = new Set(set)
  return x
}

function filter1DistinctVowel(arr) {
  return arr.filter((state) => {
    return OneVowelsCounter(state).size == 1
  })

}


function multiFilter(arr) {
  return arr.filter(obj => {
    return obj.capital.length > 7 && obj.tag.match(/[aeiou]/gi) !== null && obj.region !== "South" && obj.name.match(/([^aeiou]\w+)/g) !== null
  })
}



