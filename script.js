/* Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore. */

const bikeEl = document.getElementById('bike');

const bikeType = [
    { name: "E-bike", weight: 15 },
    { name: "Mountain bike", weight: 10 },
    { name: "City bike", weight: 8 },
    { name: "Gravel bike", weight: 5 }]

let lighterBike = bikeType[0];  //Set the first bike as the lightest to use it as the initial comparison value.

for (let i = 0; i < bikeType.length; i++) {
    const bicycle = bikeType[i];    //Get the current bike from the array

    if (bicycle.weight < lighterBike.weight) {  //Compare the current bike’s weight with the lightest so far.

        lighterBike = bicycle        //If the current bike weighs less, it becomes the new lightest bike
    }
}
//console.log(lighterBike);

bikeEl.innerHTML = `La bici più leggera è ${lighterBike.name} e pesa ${lighterBike.weight} kg.`;  //Print on screen the bike with the lowest weight.


/* Snack2**
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console. */

const footballTeams = [
    { name: "Napoli", points: 0, fouls: 0 },
    { name: "Milan", points: 0, fouls: 0 },
    { name: "Fiorentina", points: 0, fouls: 0 },
    { name: "Real Madrid", points: 0, fouls: 0 }];

function numbersRandom() {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    
    return randomNumber
}

let teamsSummary = []

//console.log(numbersRandom());

for (let i = 0; i < footballTeams.length; i++) {
    const team = footballTeams[i];

    if(team.points === 0 && team.fouls === 0){   // If points and fouls are still 0, generate random numbers
        team.points = numbersRandom();
        team.fouls = numbersRandom();
    }

//console.log(team.points, team.fouls);

    if(team.fouls != 0){
        teamsSummary.push({name: team.name, fouls: team.fouls});
    }
}

console.log(teamsSummary);