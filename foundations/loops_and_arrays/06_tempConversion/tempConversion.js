const convertToCelsius = function(x) {
    const celsius = (x - 32) * (5/9)
    const rounded = Math.round(celsius * 10) / 10
    return rounded
};

const convertToFahrenheit = function(x) {
    const fahrenheit = (x * (9/5) + 32)
    const rounded = Math.round(fahrenheit * 10) / 10
    return rounded
};

console.log(convertToCelsius(32)) // fahrenheit to celsius, should return 0

console.log(convertToFahrenheit(0)) // celsius to fahrenheit, should return 32

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
