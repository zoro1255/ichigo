import { GameCard } from './types';

export const INITIAL_STATE = {
  army: 50,
  gold: 50,
  population: 50,
  faith: 50,
  year: 298, // Starting year in GoT lore (approx)
};

export const GAME_CARDS: GameCard[] = [
  {
    id: '1',
    character: 'Master of Coin',
    text: 'The Crown is in heavy debt to the Iron Bank. Shall we raise taxes on the peasantry?',
    yesLabel: 'Raise Taxes',
    noLabel: 'Borrow More',
    yesImpact: { gold: 15, population: -15, faith: -5 },
    noImpact: { gold: 10, army: -5, faith: 0 },
    visualDescription: "Oil painting of a cunning medieval treasurer in rich velvet robes counting gold coins, candlelight, shadows, realistic style"
  },
  {
    id: '2',
    character: 'Grand Maester',
    text: 'A strange sickness spreads in Flea Bottom. We should quarantine the district immediately.',
    yesLabel: 'Quarantine',
    noLabel: 'Let it pass',
    yesImpact: { population: -5, gold: -5, faith: 5 },
    noImpact: { population: -20, gold: 0, faith: -10 },
    visualDescription: "Oil painting of an elderly wise scholar in grey robes wearing heavy metal chains around neck, reading a scroll in a dimly lit library"
  },
  {
    id: '3',
    character: 'Lord Commander',
    text: 'Wildlings are gathering at the Wall. The Night\'s Watch begs for more men.',
    yesLabel: 'Send Troops',
    noLabel: 'Ignore Them',
    yesImpact: { army: -15, faith: 5, population: 5 },
    noImpact: { army: 0, population: -10, faith: -5 },
    visualDescription: "Oil painting of a rugged bearded warrior in black fur cloak standing on a massive snowy ice wall, stern expression, winter storm background"
  },
  {
    id: '4',
    character: 'High Septon',
    text: 'The gods demand a new sept be built to honor the Seven.',
    yesLabel: 'Build It',
    noLabel: 'Refuse',
    yesImpact: { gold: -15, faith: 20 },
    noImpact: { faith: -15, gold: 5 },
    visualDescription: "Oil painting of a pious religious leader in a crystal crown and white robes, holding a seven-pointed star, stained glass background"
  },
  {
    id: '5',
    character: 'Queen Regent',
    text: 'My son requires a grand tournament for his nameday.',
    yesLabel: 'Host Feast',
    noLabel: 'Austerity',
    yesImpact: { gold: -20, population: 10, army: 5 },
    noImpact: { gold: 5, population: -5, army: -5 },
    visualDescription: "Oil painting of a beautiful and fierce noblewoman with golden hair and a crown, drinking wine from a goblet, red and gold colors"
  },
  {
    id: '6',
    character: 'Varys',
    text: 'I have found a whisper of treason among the northern lords. Shall we arrest them?',
    yesLabel: 'Arrest',
    noLabel: 'Wait',
    yesImpact: { army: 5, population: -5, faith: -5 },
    noImpact: { army: -10, population: 0, faith: 0 },
    visualDescription: "Oil painting of a bald plump man in soft flowery silk robes whispering secrets, mysterious shadows, purple tones"
  },
  {
    id: '7',
    character: 'Foreign Merchant',
    text: 'I bring exotic spices and wines, but the tariffs are too high.',
    yesLabel: 'Lower Taxes',
    noLabel: 'Keep High',
    yesImpact: { gold: 5, population: 10, army: -5 },
    noImpact: { gold: 10, population: -5 },
    visualDescription: "Oil painting of a flamboyant merchant in colorful silks holding exotic spices and fruits, bustling market background"
  },
  {
    id: '8',
    character: 'Red Priestess',
    text: 'The Lord of Light demands a sacrifice of king\'s blood to secure victory.',
    yesLabel: 'Sacrifice',
    noLabel: 'Ban Her',
    yesImpact: { faith: 15, population: -10, army: 10 },
    noImpact: { faith: -15, population: 5 },
    visualDescription: "Oil painting of a mysterious woman in red robes with dark red hair and a glowing ruby necklace, staring into a fire"
  },
  {
    id: '9',
    character: 'Sellsword Captain',
    text: 'We fight for gold. Pay us double or we walk.',
    yesLabel: 'Pay',
    noLabel: 'Let them go',
    yesImpact: { gold: -20, army: 15 },
    noImpact: { gold: 0, army: -20 },
    visualDescription: "Oil painting of a scarred mercenary soldier with a sword, greedy eyes, wearing mismatched leather armor"
  },
  {
    id: '10',
    character: 'Starving Peasant',
    text: 'My lord, winter is coming and our crops have failed. Open the granaries!',
    yesLabel: 'Feed Them',
    noLabel: 'Hoard Food',
    yesImpact: { gold: -10, population: 15, army: -5 },
    noImpact: { gold: 5, population: -20, faith: -5 },
    visualDescription: "Oil painting of a desperate muddy medieval peasant begging for food, snow falling, bleak winter background"
  },
  {
    id: '11',
    character: 'Warden of the West',
    text: 'We should mine the nearby hills more aggressively, despite the risk of collapse.',
    yesLabel: 'Mine Deep',
    noLabel: 'Safety First',
    yesImpact: { gold: 20, population: -10 },
    noImpact: { gold: -5, population: 5 },
    visualDescription: "Oil painting of a stern powerful lord in golden armor with a lion crest, wealthy, confident"
  },
  {
    id: '12',
    character: 'King Beyond the Wall',
    text: 'We only wish to pass south to escape the dead. Let us through.',
    yesLabel: 'Open Gates',
    noLabel: 'Attack',
    yesImpact: { population: 10, faith: -15, army: -5 },
    noImpact: { army: -10, population: -5, faith: 5 },
    visualDescription: "Oil painting of a wild barbarian king in heavy furs, snowy mountains background, fierce and desperate"
  }
];

export const DEATH_MESSAGES = {
  armyHigh: "Your generals grew too powerful and overthrew you in a coup.",
  armyLow: "The city was sacked by invaders. You had no one to defend the gates.",
  goldHigh: "You drowned in your own luxury, choking on a pigeon pie.",
  goldLow: " The Iron Bank does not forgive debts. An assassin found you.",
  popHigh: "The people loved you so much they crushed you in a crowded street.",
  popLow: "A peasant revolt stormed the Red Keep. Your head is on a spike.",
  faithHigh: "The Faith Militant seized power. You are now a prisoner in the Sept.",
  faithLow: "You were branded a heretic and burned by the pious mob."
};