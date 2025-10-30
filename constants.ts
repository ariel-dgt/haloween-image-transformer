import type { Character, Filter } from './types';

export const HALLOWEEN_CHARACTERS: Character[] = [
  {
    id: 'vampire',
    name: 'Vampire',
    emoji: '🧛',
    promptDetail: 'a classic, elegant vampire with fangs, pale skin, and perhaps a stylish cape.'
  },
  {
    id: 'zombie',
    name: 'Zombie',
    emoji: '🧟',
    promptDetail: 'a spooky, decaying zombie with tattered clothes and a vacant stare.'
  },
  {
    id: 'witch',
    name: 'Witch',
    emoji: '🧙',
    promptDetail: 'a magical witch with a pointed hat, maybe a cauldron or a broom in the background.'
  },
  {
    id: 'werewolf',
    name: 'Werewolf',
    emoji: '🐺',
    promptDetail: 'a fearsome werewolf under a full moon, with fur and sharp teeth.'
  },
  {
    id: 'ghost',
    name: 'Ghost',
    emoji: '👻',
    promptDetail: 'a translucent, floating ghost, making it look ethereal and spooky.'
  },
  {
    id: 'scarecrow',
    name: 'Scarecrow',
    emoji: '🎃',
    promptDetail: 'a creepy, haunted scarecrow with straw details and button eyes.'
  },
  {
    id: 'mummy',
    name: 'Mummy',
    emoji: '🤕',
    promptDetail: 'an ancient mummy wrapped in bandages, emerging from a tomb.'
  },
  {
    id: 'frankenstein',
    name: 'Monster',
    emoji: '🤖',
    promptDetail: 'a classic Frankenstein-style monster with stitches and neck bolts.'
  }
];

export const HALLOWEEN_FILTERS: Filter[] = [
    { id: 'spooky-night', name: 'Spooky Night', emoji: '🌙', promptDetail: 'a dark, spooky night setting with a full moon and bats.' },
    { id: 'cobweb-corner', name: 'Cobweb Corner', emoji: '🕸️', promptDetail: 'covered in spooky cobwebs, as if in an old haunted house.' },
    { id: 'pumpkin-patch', name: 'Pumpkin Patch', emoji: '🎃', promptDetail: 'in a pumpkin patch with glowing jack-o\'-lanterns around.' },
    { id: 'eerie-fog', name: 'Eerie Fog', emoji: '🌫️', promptDetail: 'shrouded in an eerie, thick fog.' },
    { id: 'vintage-horror', name: 'Vintage Horror', emoji: '🎬', promptDetail: 'with a grainy, black and white vintage horror movie filter.' },
    { id: 'neon-glow', name: 'Neon Glow', emoji: '✨', promptDetail: 'with vibrant, spooky neon outlines and a glowing effect.' }
];
