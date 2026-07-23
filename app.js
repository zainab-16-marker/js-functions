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


const movies=['barbie','interstellar','getOut']
console.log(movies);
console.log(movies[0]); 
movies.push('Parasite', 'Dune');

console.log("================================");

for (let idx = 0; idx < movies.length; idx++) {
  console.log(movies[idx]);
}

// for (let movie of movies) {
//   console.log(movie);
// }

console.log("================================");
movies.forEach((movie, index) => {
  if(index === 2) console.log("This is the third movie:");
  console.log(movie);
});

console.log("================================");

movies.forEach((movie) => {
  console.log(movie)
});
console.log("================sescond exercise ================");
const book=['The Shining','Pride and Prejudice'];
console.log(book[1]);
book[1]='Dune';
console.log(book[1]);

console.log("================objects================");
// const music = {
//   currentTrack: 'Just Ken',
//   volume: 70
// };

// console.log(music);
// music.currentPlaylist = ['Just Ken', 'Hey Blondie', 'What Was I Made For', 'Dance The Night'];
// console.log(music.currentPlaylist)  // ['Just Ken', 'Hey Blondie', 'What Was I Made For', 'Dance The Night'] 

const music = {
  currentTrack: 'Just Ken',
  currentPlaylist: ['Just Ken', 'Hey Blondie', 'What Was I Made For', 'Dance The Night'],
  volume: 70, 
  mute() {
    music.volume = 0;
  },
  next() {
    music.trackIdx += 1;
  },
}

// Let's lower the volume: 
music.volume = 60;

console.log(music.volume) 
console.log('-------------------');
delete music.currentPlaylist

console.log(music)