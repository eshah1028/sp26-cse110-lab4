for(let car in statistics){
    const value = statistics[car];
    if(car[0] === 'r'){
        console.log(value);
    }
    else if(typeof value == "number" && value%2 == 1){
        console.log(value);
    }
}