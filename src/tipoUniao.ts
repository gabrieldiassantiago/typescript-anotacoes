const humidity = 79;

type OneThrougthFive = 1 | 2 | 3 | 4 | 5;
let lowNumber: OneThrougthFive = 3; //este valor é valido pois está dentro do range

lowNumber = 8;// erro, pois o valor está fora do range definido

type Evens = 2 | 4 | 6 | 8 | 10;
let evenNumber: Evens = 4; //valor valido

evenNumber = 11; //erro, valor fora do range definido


