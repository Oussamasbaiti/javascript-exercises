const removeFromArray = function(array , ...agrementsToRemove ) {
    
    const newArray = array.slice();

    for (let i = 0; i < agrementsToRemove.length; i++) {
        for (let j = 0; j < newArray.length; j++) {
            if(newArray[j] === agrementsToRemove[i]){
                newArray.splice(j , 1)
                j--
                
            }
            
        }
        
    }
    
    return newArray
};


removeFromArray([1, 2, 3, 4], 3 );






// Do not edit below this line
module.exports = removeFromArray;
