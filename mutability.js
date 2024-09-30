const person = {
    name: 'Rick',
    age: 77,
    country: 'US',
    
  }

  const clone1 = structuredClone(person)
  const clone2 = structuredClone(person)
  /* Object.assign(clone1, person) */
  const samePerson = person
  
person.country = 'FR'
person.age += 1