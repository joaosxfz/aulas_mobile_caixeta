import { Smartphone } from './smartphone.mjs';

const moto = new Smartphone('Moto G85', 'Android', ['acelerômetro', 'proximidade', 'luz ambiente']);

console.log(moto.temSensor('proximidade'));
console.log(moto.descricao());