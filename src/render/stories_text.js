// Every word of the street stories, in one place. Change what you like here: nothing else depends on the wording.
// title and line appear when a story is found; other endings of the same story stand beside them. {hi} becomes Bom dia, Boa tarde or Boa noite.
import { PL } from '../place.js';
const CENTRE = {
  window: { title: 'The ground-floor window', line: 'She has watched this street since before it had bicycles. You are now part of the programme.',
    says: ['{hi}! Devagar. The street has been here eight hundred years, it can wait.', 'You again? Good. The brakes sound better today.', 'My cousin took this corner faster. He had style. And a plaster cast.', 'You are climbing on an empty stomach. I can hear it from here.', 'The gas man was quicker, and he was carrying the bottles.', 'If you see a cat up by the castle, tell him lunch is at one.', 'Mind the third stone. It moves. I have told the council.', 'Up or down, you always look surprised.', 'I am not looking out of the window. I am airing the room.'],
    wheelie: 'Two wheels, meu amor. You paid for two.' },
  fado: { title: 'Between two verses', line: 'She stops singing and lets the guitar finish the thought. In the doorway, nobody coughs.', says: ['Shh. Silêncio.', 'Stay. The sad one comes next.', 'You can breathe between the songs.'] },
  tram: { title: 'Só um minuto', line: '“Back in a minute”, said the note on the windscreen. One metre to the right, and the 28 is a tram again.', says: ['It was only one minute.', 'Which minute, though? Yesterday’s?', 'I would fold the mirror. That helps.', 'He is buying bread. I know him. He talks.'], owner: 'Já vai, já vai! Can nobody buy bread any more?' },
  delivery: { title: 'Six warm pastéis', line: 'For Dona Celeste at Largo da Graça. They stay warm for about {min} minutes. The hill is not included.', ask: 'Going up to Graça? Stop a second, I have something warm.', go: 'Do not eat the sixth one. I counted.', to: 'Pastéis for Graça',
    done: 'Still warm', doneLine: 'Dona Celeste checks the bag with the flat of her hand and says nothing. There is no higher mark. The sixth one is yours.', cold: 'Not quite warm', coldLine: 'Dona Celeste has an oven and no hard feelings. The sixth one is still yours.', late: 'The pastéis have cooled down. Nobody in Graça will tell.', thanks: 'Finally! Sit, sit. No? Then take one for the way down.', later: 'She rang. She says you may come again.', wait: 'He said somebody on a bicycle. I have put the coffee on.' },
  dog: { title: 'The escort', line: 'No lead, no name tag, no hurry. This is where his street ends, so this is where he stops.' },
  cat: { title: 'The management', line: 'He has not moved today. The wall has been asked to do the same.' },
  photo: { title: 'Both of them, for once', line: 'Four hundred photos of Lisbon, and yours is the only one with both of them in it.', ask: 'Desculpe! One photo of the two of us? Just stop here a second.', says: ['Say bacalhau!', 'One more? No. That was the one.'], after: 'That is the one we will print.' },
  ball: { title: 'One touch', line: 'Straight back to the kerb. The coach is seven years old and nods once. That is high praise.', waited: 'You waited, and the ball came back by itself. That is the good thing about a city of slopes.', call: 'A bola!', hold: 'Ficas aqui. The ball knows the way.', thanks: 'Boa!', missed: 'The next one will stop. You will see.' },
  sardines: { title: 'Smoke signals', line: 'Sardines are ready when the whole of Alfama knows about it. That was some minutes ago.', says: ['Two minutes. I also said that two minutes ago.', 'On bread. Never with a fork.', 'The smoke follows the hungry one. It is science.'] },
  cards: { title: 'The long game', line: 'They play for coffee. By now, one of them owes the other a small café.', says: ['Trunfo!', 'Again with the seven?', 'I saw that.', 'You did not see that.'] },
  laundry: { title: 'The order of the line', line: 'Sheets towards the street, socks behind, and nobody’s business in the middle.', says: ['Do not splash. They are nearly dry.', 'If it rains now, I will know who brought it.', 'The wind does the ironing here.'] },
  chess: { title: 'Move forty-one', line: 'White has been thinking since this morning. Black has ordered another coffee.', night: 'It is the middle of the night, and it is still White’s move.', says: ['Hm.', 'No hurry.', 'He is thinking.', 'I was thinking.'] },
  pigeons: { title: 'The census', line: 'He counts the pigeons of Rossio every day. He had got as far as thirty-one.', calm: 'He counts the pigeons of Rossio every day. Thirty-one. Thirty-two, now that you slowed down.', says: ['… twenty-nine, thirty …', 'And now again from the beginning.', 'That one I have counted twice.'] },
  race: { title: 'First to the top', line: 'He says he was only warming up, and rings his bell for you anyway.', lost: 'Second to the top', lostLine: 'He got there first and slowed down so that you could say hello. That is the polite way to win.', start: 'To the top? Loser rings the bell.', won: 'Pronto, pronto. My saddle was too low.', beat: 'You nearly had me at the lamp post.' },
};
/** Belém: the same kinds of encounters in other places, with their own words where the place matters. */
const { window: W, delivery: D, dog, cat, photo: F, cards, pigeons: G, race } = CENTRE, BELEM = {
  delivery: { ...D, line: 'For Senhor Américo, who sells tickets at the tower. They stay warm for about {min} minutes. The wind is not included.', ask: 'Going down to the tower? Stop a second, I have something warm.', go: 'Do not eat the sixth one. I counted.', to: 'Pastéis for the tower', doneLine: 'Senhor Américo closes the window, opens the bag, and the tower is shut for four minutes. The sixth one is yours.', coldLine: 'Senhor Américo puts them on the radiator, next to yesterday’s. The sixth one is still yours.', late: 'The pastéis have cooled down. Nobody at the tower will tell.', thanks: 'At last. The tower has waited five hundred years, but I have not.', later: 'He rang. He says the tower is open again.', wait: 'They said somebody on a bicycle. I have found the cinnamon.' },
  window: { ...W, line: 'The queue for pastéis ends below her window. She has never stood in it, and she has opinions.', says: ['{hi}! The queue is on the other side.', 'Forty minutes, they wait. I have a cousin in the kitchen.', 'With cinnamon. Do not let anybody tell you otherwise.', 'You again? Good. The brakes sound better today.', 'They built the monastery in a hundred years. My bathroom took longer.', 'I am not looking out of the window. I am airing the room.'] },
  photo: { ...F, title: 'Everybody in the picture', line: 'Two on foot and a whole crew of stone behind them. Nobody blinked.' },
  dog, cat, cards,
  pigeons: { ...G, line: 'He counts the pigeons of Praça do Império every day. He had got as far as thirty-one.', calm: 'He counts the pigeons of Praça do Império every day. Thirty-one. Thirty-two, now that you slowed down.' },
  race,
};
export const TALES = PL.id === 'belem' ? BELEM : CENTRE;
export const COUNT = 'Story {n} of {N}', ALL = ['All {N} stories', PL.id ? 'Belém has no secrets left. It will have made new ones by tomorrow.' : 'Lisbon has no secrets left. It will have made new ones by tomorrow.'];
/** What people on the street say. One is chosen at random from every list whose condition holds. */
export const STREET = {
  hey: ['Eh pá! I live here too.', 'Cuidado!', 'Ai! There are eggs in this bag.', 'Devagar, devagar.', 'The bell is the round thing on the left.', 'Close. Very close. Boa.', 'My heart is also from 1902, please.'],
  bell: ['I am moving, I am moving.', 'I heard you. So did the other side of the river.', 'Passa, passa.', 'Nice bell.', 'Sim, sim. Força!'],
  pass: ['{hi}!', 'Força!', 'Boa viagem.', 'Is it electric? Of course it is electric.', 'Left, then up. It is always up.'],
  climb: ['Sobe, sobe! It gets steeper.', 'In my day we pushed.', 'Only six more hills.', 'Breathe. The view is at the top.'],
  fast: ['Somebody has a ferry to catch.', 'The river is not going anywhere!'],
  rails: ['Mind the rails. They like thin wheels.'],
  night: ['Lights on. Very good.', 'Still riding? So is the night bus.'],
  early: ['Coffee first. Then hills.'],
  wheelie: ['Show-off. Do it again.', 'The front one also works, you know.'],
};
export const hello = (h) => (h >= 5 && h < 12.5 ? 'Bom dia' : h >= 12.5 && h < 20 ? 'Boa tarde' : 'Boa noite');
