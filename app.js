function sayHello(name) {
  console.log(`Hello ${name}`);
}
sayHello('zainab');


function printBanner(text) {
  console.log('========================');
  console.log(text);
  console.log('========================');
}

printBanner('We can make this banner say anything!');

const phrase = 'say anything!';

printBanner(phrase);

function add(numA, numB) {
  return numA + numB;
}
add(1, 6);


function planetHasWater(plant){
    if(plant=='erth'||plant=='mars'){
        console.log(true);
    }
    else{
      console.log(false) ;
    }
return plant;
}
plant('erth');