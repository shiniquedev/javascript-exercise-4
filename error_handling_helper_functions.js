// TODO: Create a function that validates user input
function validateUser(name, age) {
    try {
        if (name == "") {
            throw "Name cannot be empty"
        }

        if (isNaN(age)) {
            throw "Age must be a number"
        }

        console.log("User is valid")
    }
    catch (error) {
        console.log(error)
    }
}

validateUser("John", 20)
validateUser("", 20)
validateUser("John", "abc")

// TODO: Create a function that demonstrates multiple error types
function showErrors(type) {
    try {

        if (type == "reference") {
            console.log(myVariable)
        }

        if (type == "custom") {
            throw "This is a custom error"
        }

        console.log("No errors")

    }
    catch (error) {
        console.log(error.message)
    }
}

showErrors("reference")
showErrors("custom")
showErrors("none")

// TODO: Create a collection of helper functions for string manipulation
function makeUpper(word) {
    return word.toUpperCase()
}

function makeLower(word) {
    return word.toLowerCase()
}

function countLetters(word) {
    return word.length
}

console.log(makeUpper("javascript"))
console.log(makeLower("HELLO"))
console.log(countLetters("Life Choices"))

// TODO: Create helper functions for array operations
function firstItem(array) {
    return array[0]
}

function lastItem(array) {
    return array[array.length - 1]
}

function countItems(array) {
    return array.length
}

let numbers = [10, 20, 30, 40, 50]

console.log(firstItem(numbers))
console.log(lastItem(numbers))
console.log(countItems(numbers))