import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

myEmitter.on('myEvent', () => {
  console.log('first event listener');
});

myEmitter.on('myEvent', () => {
  console.log('second event listener');
});

myEmitter.on('otherEvent', () => {
  console.log('Other event');
});

// Default listeners qty is 10, but we can change it
myEmitter.setMaxListeners(25);
console.log(myEmitter.getMaxListeners());

console.log(myEmitter.eventNames());

setTimeout(() => myEmitter.emit('myEvent'), 1000);
