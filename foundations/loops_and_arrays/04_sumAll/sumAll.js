function sumAll(a , b){
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
        return "ERROR"


    }else if(a > b){
        const reset = a;
        a = b 
        b = reset
    }
    let sum = 0 ;
    for (let i = a - 1; i < b ; i++) {
        
        sum += a++
        
        
    }
    return sum
}

console.log(sumAll(1 , 4))









// Do not edit below this line
module.exports = sumAll;
