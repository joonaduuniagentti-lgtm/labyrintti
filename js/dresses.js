// Leian mekot. Ensimmäinen on ilmainen ja aina omistettu, muut maksavat 100 kolikkoa.
// Ostetut mekot tallennetaan tunnuksen (id) perusteella: älä muuta tunnuksia.
// shape: 'aline' (tavallinen), 'tutu', 'gown' (pitkä juhlamekko), 'ballgown' (prinsessamekko),
//        'mermaid' (merenneito) · sash = vyön väri, gem = tiaran jalokiven väri
// pattern.type: dots, hstripes, diag, rainbow, hearts, stars, flowers, seeds, clouds,
//               snow, sparkles, scales, paws, planets, emblem, pastelhem, checks, zigzag,
//               sprinkles, cherries, leaves, balloons, notes
// head: antennae, leaves, bigbow, catears, spikes, starclip, snowclip, shellclip,
//       flowercrown, horn, tiara, crown, bunnyears, bearears, moonclip, elfhat
// wings: bee, fairy, butterfly · cape: viitan väri
export const DRESSES = [
  {
    id: 'pinkki', name: 'Pinkki mekko', price: 0,
    dress: '#ff6fae', light: '#ffc2dc', shoes: '#d81b60', collar: '#ffffff',
  },
  {
    id: 'pilvi', name: 'Pilvimekko', price: 100,
    dress: '#7cc8ff', light: '#d6efff', shoes: '#3a86ff', collar: '#ffffff',
    pattern: { type: 'clouds', color: '#ffffff' },
  },
  {
    id: 'leppakerttu', name: 'Leppäkerttu', price: 100,
    dress: '#e63946', light: '#ff8a94', shoes: '#2b2d42', collar: '#2b2d42',
    pattern: { type: 'dots', color: '#2b2d42', size: 1.25 }, head: 'antennae', headColor: '#2b2d42',
  },
  {
    id: 'mansikka', name: 'Mansikka', price: 100,
    dress: '#ff3b5c', light: '#ff9aab', shoes: '#3fae5a', collar: '#3fae5a',
    pattern: { type: 'seeds', color: '#ffe066' }, head: 'leaves',
  },
  {
    id: 'sydan', name: 'Sydänmekko', price: 100,
    dress: '#ffffff', light: '#ffd6e4', shoes: '#ff4d6d', collar: '#ffd6e4',
    pattern: { type: 'hearts', color: '#ff4d6d' }, head: 'bigbow', headColor: '#ff4d6d',
  },
  {
    id: 'kukka', name: 'Kukkamekko', price: 100,
    dress: '#7ed957', light: '#c9f2b0', shoes: '#ff7aa2', collar: '#ffffff',
    pattern: { type: 'flowers', colors: ['#ffffff', '#ffd23f', '#ff7aa2'] }, head: 'flowercrown',
  },
  {
    id: 'karkki', name: 'Karkkimekko', price: 100,
    dress: '#ff8cc6', light: '#ffffff', shoes: '#9b5de5', collar: '#ffffff',
    pattern: { type: 'diag', color: '#ffffff' }, head: 'bigbow', headColor: '#9b5de5',
  },
  {
    id: 'sateenkaari', name: 'Sateenkaari', price: 100,
    dress: '#ff595e', light: '#ffffff', shoes: '#6a4c93', collar: '#ffffff',
    pattern: { type: 'rainbow' },
  },
  {
    id: 'mehilainen', name: 'Mehiläinen', price: 100,
    dress: '#ffd23f', light: '#fff1a8', shoes: '#2b2d42', collar: '#2b2d42',
    pattern: { type: 'hstripes', color: '#2b2d42' }, wings: 'bee', head: 'antennae', headColor: '#2b2d42',
  },
  {
    id: 'kissa', name: 'Kissamekko', price: 100,
    dress: '#9aa0b5', light: '#d5d8e3', shoes: '#5f6489', collar: '#ffb3c6',
    pattern: { type: 'paws', color: '#ffffff' }, head: 'catears', headColor: '#9aa0b5',
  },
  {
    id: 'lumi', name: 'Lumihiutale', price: 100,
    dress: '#9fd8ff', light: '#e8f6ff', shoes: '#4a8fc4', collar: '#ffffff', shape: 'gown',
    pattern: { type: 'snow', color: '#ffffff' }, head: 'snowclip',
  },
  {
    id: 'tahti', name: 'Tähtiyö', price: 100,
    dress: '#2b2f77', light: '#5a60c0', shoes: '#ffd60a', collar: '#ffd60a',
    pattern: { type: 'stars', color: '#ffd60a' }, head: 'starclip',
  },
  {
    id: 'dino', name: 'Dinosaurus', price: 100,
    dress: '#3fae5a', light: '#a6e3a1', shoes: '#2a7a3c', collar: '#a6e3a1',
    pattern: { type: 'dots', color: '#2f8f47', size: 0.8 }, head: 'spikes', headColor: '#2a8a44', tail: '#3fae5a',
  },
  {
    id: 'ballerina', name: 'Ballerina', price: 100,
    dress: '#ff9cc9', light: '#ffe0ee', shoes: '#ff6fae', collar: null, shape: 'tutu',
    pattern: { type: 'sparkles', color: '#ffffff' }, head: 'bigbow', headColor: '#ffb3d6',
  },
  {
    id: 'perhonen', name: 'Perhonen', price: 100,
    dress: '#ff9f1c', light: '#ffd08a', shoes: '#e85d04', collar: '#ffffff',
    pattern: { type: 'dots', color: '#ffffff', size: 0.75 }, wings: 'butterfly', head: 'antennae', headColor: '#5a3a1a',
  },
  {
    id: 'avaruus', name: 'Avaruusmekko', price: 100,
    dress: '#4b3f8f', light: '#b8a6d9', shoes: '#2b2d42', collar: '#b8a6d9',
    pattern: { type: 'planets' }, head: 'starclip',
  },
  {
    id: 'merenneito', name: 'Merenneito', price: 100,
    dress: '#19b5a5', light: '#7fe3d6', shoes: null, collar: null, shape: 'mermaid',
    pattern: { type: 'scales', color: '#7fe3d6' }, head: 'shellclip',
  },
  {
    id: 'sankari', name: 'Supersankari', price: 100,
    dress: '#3a86ff', light: '#9cc3ff', shoes: '#e63946', collar: null,
    pattern: { type: 'emblem', color: '#ffd23f' }, cape: '#e63946',
  },
  {
    id: 'keiju', name: 'Keiju', price: 100,
    dress: '#c3a6ff', light: '#eadcff', shoes: '#9b5de5', collar: null, shape: 'tutu',
    pattern: { type: 'sparkles', color: '#ffffff' }, wings: 'fairy', head: 'flowercrown',
  },
  {
    id: 'yksisarvinen', name: 'Yksisarvinen', price: 100,
    dress: '#ffffff', light: '#ffd6f0', shoes: '#c3a6ff', collar: '#ffd6f0',
    pattern: { type: 'pastelhem' }, head: 'horn',
  },
  {
    id: 'prinsessa', name: 'Prinsessa', price: 100,
    dress: '#ff8fc8', light: '#ffd1e8', shoes: '#ff4f8b', collar: '#ffd60a', shape: 'gown',
    pattern: { type: 'sparkles', color: '#fff3b0' }, head: 'tiara',
  },
  {
    id: 'kulta', name: 'Kultainen juhlamekko', price: 100,
    dress: '#f4c430', light: '#fff1a8', shoes: '#d49b00', collar: '#ffffff', shape: 'gown',
    pattern: { type: 'sparkles', color: '#ffffff' }, head: 'crown',
  },
  // --- toinen erä
  {
    id: 'kirsikka', name: 'Kirsikka', price: 100,
    dress: '#ffffff', light: '#ffd6dc', shoes: '#e63946', collar: '#ffd6dc',
    pattern: { type: 'cherries', color: '#e63946' }, head: 'bigbow', headColor: '#e63946',
  },
  {
    id: 'vesimeloni', name: 'Vesimeloni', price: 100,
    dress: '#ff5d73', light: '#7ed957', shoes: '#3fae5a', collar: '#7ed957',
    pattern: { type: 'seeds', color: '#2b2d42' },
  },
  {
    id: 'piknik', name: 'Piknikmekko', price: 100,
    dress: '#ffffff', light: '#ffb3bd', shoes: '#e63946', collar: '#ffffff',
    pattern: { type: 'checks', color: '#ff4d6d' }, head: 'bigbow', headColor: '#ff4d6d',
  },
  {
    id: 'pupu', name: 'Pupu', price: 100,
    dress: '#fdf6ff', light: '#ffd6e8', shoes: '#ff9ec7', collar: '#ffb3c6',
    pattern: { type: 'dots', color: '#ffc2dc', size: 0.7 }, head: 'bunnyears', headColor: '#ffffff',
  },
  {
    id: 'panda', name: 'Panda', price: 100,
    dress: '#ffffff', light: '#3d3d4e', shoes: '#2b2d42', collar: '#2b2d42',
    pattern: { type: 'paws', color: '#2b2d42' }, head: 'bearears', headColor: '#2b2d42',
  },
  {
    id: 'nalle', name: 'Nalle', price: 100,
    dress: '#c68b59', light: '#ecc9a2', shoes: '#7a4a2a', collar: '#ecc9a2',
    pattern: { type: 'hearts', color: '#ecc9a2' }, head: 'bearears', headColor: '#a8693d',
  },
  {
    id: 'syksy', name: 'Syksyn lehdet', price: 100,
    dress: '#ffe8b8', light: '#ffb703', shoes: '#9d4a12', collar: '#e85d04',
    pattern: { type: 'leaves' },
  },
  {
    id: 'ilmapallo', name: 'Ilmapallot', price: 100,
    dress: '#fff6c7', light: '#ffe066', shoes: '#3a86ff', collar: '#ffffff',
    pattern: { type: 'balloons' },
  },
  {
    id: 'musiikki', name: 'Musiikki', price: 100,
    dress: '#b8a6ff', light: '#e2d9ff', shoes: '#5b4bb5', collar: '#ffffff',
    pattern: { type: 'notes', color: '#3d2f7a' }, head: 'starclip',
  },
  {
    id: 'siksak', name: 'Siksak', price: 100,
    dress: '#19b5a5', light: '#a6f0e6', shoes: '#ff9f1c', collar: '#ffffff',
    pattern: { type: 'zigzag', color: '#ffffff' },
  },
  {
    id: 'jaatelo', name: 'Jäätelö', price: 100,
    dress: '#ffc8e4', light: '#fff0f7', shoes: '#ff6fae', collar: null, shape: 'tutu',
    pattern: { type: 'sprinkles' }, head: 'bigbow', headColor: '#ff6fae',
  },
  {
    id: 'kuu', name: 'Kuutamo', price: 100,
    dress: '#1f2a5c', light: '#3b4a8f', shoes: '#ffe066', collar: '#ffe066', shape: 'gown',
    pattern: { type: 'stars', color: '#fff3b0' }, head: 'moonclip',
  },
  {
    id: 'tonttu', name: 'Joulutonttu', price: 100,
    dress: '#d62839', light: '#ffffff', shoes: '#2f8f47', collar: '#ffffff',
    pattern: { type: 'snow', color: '#ffffff' }, head: 'elfhat', headColor: '#d62839',
  },
  {
    id: 'hopea', name: 'Hopeatähti', price: 100,
    dress: '#c9d2e3', light: '#f2f5fa', shoes: '#8d96ab', collar: '#ffffff', shape: 'gown',
    pattern: { type: 'sparkles', color: '#ffffff' }, head: 'tiara',
  },
  // --- prinsessamekot (shape 'ballgown': leveä kerroksellinen helma ja vyörusetti)
  {
    id: 'ruusuprinsessa', name: 'Ruusuprinsessa', price: 100,
    dress: '#ff7eb6', light: '#ffd1e6', sash: '#ffffff', shoes: '#ff4f8b', collar: '#ffffff', shape: 'ballgown',
    pattern: { type: 'flowers', colors: ['#ff3d81', '#ffffff', '#ffb3d1'] }, head: 'tiara', gem: '#ff3d81',
  },
  {
    id: 'jaaprinsessa', name: 'Jääprinsessa', price: 100,
    dress: '#8fd3ff', light: '#e3f5ff', sash: '#ffffff', shoes: '#4a8fc4', collar: '#ffffff', shape: 'ballgown',
    pattern: { type: 'snow', color: '#ffffff' }, head: 'tiara', gem: '#4cc9f0',
  },
  {
    id: 'aamuruskoprinsessa', name: 'Aamuruskoprinsessa', price: 100,
    dress: '#ffa94d', light: '#ffe0b8', sash: '#ff6fae', shoes: '#ff6fae', collar: '#ffe066', shape: 'ballgown',
    pattern: { type: 'sparkles', color: '#fff3b0' }, head: 'crown',
  },
  {
    id: 'liljaprinsessa', name: 'Liljaprinsessa', price: 100,
    dress: '#b79cff', light: '#ece3ff', sash: '#ffffff', shoes: '#7b5fd6', collar: '#ffffff', shape: 'ballgown',
    pattern: { type: 'flowers', colors: ['#ffffff', '#ffe066'] }, head: 'flowercrown',
  },
  {
    id: 'helmiprinsessa', name: 'Helmiprinsessa', price: 100,
    dress: '#fff6ea', light: '#ffe8f0', sash: '#ffb3c6', shoes: '#ffb3c6', collar: '#ffd6e4', shape: 'ballgown',
    pattern: { type: 'dots', color: '#ffffff', size: 0.6 }, head: 'tiara', gem: '#c9b8ff',
  },
  {
    id: 'tahtiprinsessa', name: 'Tähtiprinsessa', price: 100,
    dress: '#5b3fb5', light: '#a58cf0', sash: '#ffd60a', shoes: '#ffd60a', collar: '#ffd60a', shape: 'ballgown',
    pattern: { type: 'stars', color: '#ffd60a' }, head: 'crown',
  },
  {
    id: 'keijuprinsessa', name: 'Keijuprinsessa', price: 100,
    dress: '#7fe0c4', light: '#d6fff3', sash: '#ffffff', shoes: '#2ec2a0', collar: '#ffffff', shape: 'ballgown',
    pattern: { type: 'sparkles', color: '#ffffff' }, wings: 'fairy', head: 'tiara', gem: '#2ec2a0',
  },
];

export const DEFAULT_DRESS = DRESSES[0].id;
export const dressById = (id) => DRESSES.find((d) => d.id === id) || DRESSES[0];
