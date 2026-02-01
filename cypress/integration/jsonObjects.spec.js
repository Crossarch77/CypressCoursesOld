/// <reference types="cypress" />

describe('JSON objects', () =>{
    //cy.openHomePage()

    const simpleObject = {"key":"value", "key2":"value"}

    const simpleArray = [ "value 1", "value 2", "value 3"]

    const arrayOfObjects = [{"key":"value"}, {"key2":"value2"}]

    const typesOfData = [{"string":"this is a string"}, {"number":2}]

    const mix = {
        "First Name":"Demetri",
        "Last Name":"Malistki",
        "Age":27,
        "Students":[
            {
                "First Name":"test",
                "Last Name":"test"
            },
            {
                "First Name":"test2",
                "Last Name":"test2"
            }
        ]
    }

    console.log(simpleObject.key2)
    console.log(simpleObject["key2"])
    console.log(simpleArray[0])
    console.log(arrayOfObjects[0].key)
    console.log(mix.Students[0]["First Name"])
})