function calculateElectrons(dice){
    var totalElectrons = 0;

    for (var i = 0; i < dice.length; i++) {
       
        if (dice[i] === 3){
            totalElectrons += 2; //Wuerfel 3 hat 2 Elektronen
        }
        else if (dice[i] === 5){
            totalElectrons += 4; //Wuerfel 5 hat 4 Elektronen
        }

        }
    

    return totalElectrons;
}