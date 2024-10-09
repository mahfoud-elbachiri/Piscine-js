/* obj = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
]
  */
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
  return  arr.filter((state) => {
    return state.match(/[aeiou]/gi).length > 4
  })

}


function OneVowelsCounter(state) {
  let set = []
  for (let i = 0; i < state.length; i++) {
    state =  state.toLowerCase()
    if (/[aeiou]/gi.test(state[i])) {
      set.push(state[i])

    }

  }
  let x = new Set(set)
  return x
}

function filter1DistinctVowel(arr) {
  return arr.filter((state) => {
    return OneVowelsCounter(state).size === 1
  })

}


function multiFilter(arr) {
  return arr.filter(obj => {
    return obj.capital.length > 7 && obj.tag.match(/[aeiou]/gi) !== null && obj.region !== "South" && obj.name.match(/([^aeiou]\w+)/g) !== null
  })
}


/* console.log(filter1DistinctVowel(obj)); */