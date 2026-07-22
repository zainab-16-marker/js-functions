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


// function planetHasWater(plant){
//     if(plant=='erth'||plant=='mars'){
//         console.log(true);
//     }
//     else{
//       console.log(false) ;
//     }
// return plant;
// }
// plant('erth');

let num=19
if(true){
    console.log(num);
    if(true){
    const num=22
}
console.log(num);
}



let a = 4;

const foo = (x) => {
  let b = a * 4;

  const bar = (y) => {
    let c = y * b;
    return c;
  }

  return bar(b);
}

console.log(foo(a));