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

/* Getters and setters allow you to control
how your object properties are accessed and modified.

can be used to validate data before it is set to an object. */