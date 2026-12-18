const sumAll = function(a , b) {
    let sum = 0;
    const numbers =[];

    if(!Number.isInteger(a) || a < 0 || !Number.isInteger(b) || b < 0 ){
        return "ERROR"
    }else if (a > b) {
        sum = b - 1
        for (let i = b - 1; i < a; i++) {
            sum = sum + 1;
            numbers.push(sum)
        }   
    }else{
       sum = a - 1
        for (let i = a - 1; i < b; i++) {
            sum = sum + 1;
            numbers.push(sum)
            console.log(sum)
        }   
    }
    
    
    console.log(numbers)
    const totalSum = numbers.reduce((accumolator , current) => {
        return accumolator + current
    },0)
    
    
    return totalSum
};



sumAll(2, 4)







// Do not edit below this line
module.exports = sumAll;
