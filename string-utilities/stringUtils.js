function capitalize(str) {
    if (typeof str !== 'string') {
        throw new TypeError('Input must be a string.');
    }
    let firstLetter = str[0].toUpperCase();
    let rest = str.slice(1);
    return firstLetter + rest;
}

function reverse(str) {
    if (typeof str !== 'string') {
        throw new TypeError('Input must be a string.');
    }
    let reversedString = str.split('').reverse().join('')
    return reversedString;
}

function contains(str, substr) {
    if (typeof str !== 'string') {
        throw new TypeError('Input must be a string.');
    }
    let result = str.includes(substr);
    return result;
}

module.exports = { capitalize, reverse, contains };
