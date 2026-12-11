const repeatString = function(string , number) {
  const Strings = [];

  if (number < 0){
    return "ERROR"
  }else{
    for (let i = 0; i < number; i++) {   
        
            Strings.push(string)  
    }
  }

    
    return Strings.join('')
};
repeatString("hey" , 3)
// Do not edit below this line
module.exports = repeatString;
