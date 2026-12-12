const reverseString = function(str) {
    const splitArray = str.split('')
    const reversed = splitArray.map((char , index) => {
        return splitArray[splitArray.length - 1 - index]
    });

 
    return reversed.join('')
    
};

console.log(reverseString('hello there'))

// Do not edit below this line
module.exports = reverseString;
