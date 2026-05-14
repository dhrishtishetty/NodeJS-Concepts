// npm i sillyname
// using commonjs, by default (require)
var generateName = require('sillyname');
var sillyName = generateName();
console.log(`My name is ${sillyName}`);


// npm i superheroes
// using esm, in package.json "type":"module" (import)
import {randomSuperhero} from 'superheroes';
var name = randomSuperhero();
console.log(`I am ${name}`);

// go through npm package documentation