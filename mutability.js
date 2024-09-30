const person = {
    name: 'Rick',
    age: 77,
    country: 'US',
  }

const clone1 = structuredClone(person)
const clone2 = structuredClone(person)
const samePerson = structuredClone(person)

person.country = 'FR'

console.log(person)