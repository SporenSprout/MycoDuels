
import { Rank, User, Mushroom, LeaderboardEntry, GameHistoryEntry } from './types';

export const ACCENT_COLOR = 'cyan';

export const MOCK_USER: User = {
  id: 'user_123',
  username: 'MycoNinja',
  avatarUrl: '/avatars/avatar1.png',
  rank: Rank.FORAGER,
  xp: 4280,
  wins: 88,
  losses: 31,
  mycodexCompletion: 64,
};

export const MOCK_OPPONENT: User = {
    id: 'user_456',
    username: 'FungiFanatic',
    avatarUrl: '/avatars/avatar2.png',
    rank: Rank.FORAGER,
    xp: 4150,
    wins: 75,
    losses: 40,
    mycodexCompletion: 58,
};

export const MOCK_AVATARS: string[] = [
    '/avatars/avatar1.png',
    '/avatars/avatar2.png',
    '/avatars/avatar3.png',
    '/avatars/avatar4.png',
    '/avatars/avatar5.png',
    '/avatars/avatar6.png',
];

export const MOCK_MUSHROOMS: Mushroom[] = [
  { id: '1', scientificName: 'Amanita muscaria', commonName: 'Fly Agaric', edibility: 'Poisonous', keyIdentifiers: ['Red cap with white spots', 'White gills', 'Ring on stem'], habitat: 'Coniferous and deciduous woodlands', images: ['/mushrooms/amanita.jpg', '/mushrooms/amanita_2.jpg'], discovered: true },
  { id: '2', scientificName: 'Boletus edulis', commonName: 'King Bolete', edibility: 'Choice', keyIdentifiers: ['Brown, bun-shaped cap', 'Spongy underside', 'Thick stem'], habitat: 'Under pine, spruce, and hemlock trees', images: ['/mushrooms/boletus.jpg'], discovered: true },
  { id: '3', scientificName: 'Cantharellus cibarius', commonName: 'Chanterelle', edibility: 'Choice', keyIdentifiers: ['Golden color', 'Funnel-shaped', 'Wavy cap margin'], habitat: 'Hardwood forests', images: ['/mushrooms/chanterelle.jpg'], discovered: true },
  { id: '4', scientificName: 'Laetiporus sulphureus', commonName: 'Chicken of the Woods', edibility: 'Edible', keyIdentifiers: ['Bright orange-yellow', 'Grows in shelf-like clusters', 'No gills (pores)'], habitat: 'On dead or dying hardwood trees', images: ['/mushrooms/chicken.jpg'], discovered: true },
  { id: '5', scientificName: 'Pleurotus ostreatus', commonName: 'Oyster Mushroom', edibility: 'Choice', keyIdentifiers: ['Oyster-shell shape', 'Grows in clusters', 'White to light brown'], habitat: 'On hardwood trees, especially beech and aspen', images: ['/mushrooms/oyster.jpg'], discovered: false },
  { id: '6', scientificName: 'Grifola frondosa', commonName: 'Maitake', edibility: 'Choice', keyIdentifiers: ['Large cluster of gray-brown caps', 'Feathery appearance', 'Grows at base of oaks'], habitat: 'Base of oak trees', images: ['/mushrooms/maitake.jpg'], discovered: false },
  { id: '7', scientificName: 'Morchella esculenta', commonName: 'Morel', edibility: 'Choice', keyIdentifiers: ['Honeycomb-like cap', 'Hollow stem', 'Conical shape'], habitat: 'Around dead elms, old orchards, and woods', images: ['/mushrooms/morel.jpg'], discovered: false },
  { id: '8', scientificName: 'Coprinus comatus', commonName: 'Shaggy Mane', edibility: 'Edible', keyIdentifiers: ['Cylindrical white cap', 'Covered in shaggy scales', 'Turns to black ink with age'], habitat: 'Lawns, gravel roads, and waste areas', images: ['/mushrooms/shaggy.jpg'], discovered: false },
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
    { rank: 1, user: { ...MOCK_USER, username: 'MycoMaster', rank: Rank.MYCOLOGIST, xp: 15200 } },
    { rank: 2, user: { ...MOCK_USER, username: 'SporeLord', rank: Rank.MYCOLOGIST, xp: 14800 } },
    { rank: 3, user: { ...MOCK_USER, username: 'Champignon', rank: Rank.EXPERT, xp: 12100 } },
    { rank: 4, user: MOCK_USER }, // Our user
    { rank: 5, user: MOCK_OPPONENT },
    //... add more for a full list
];

export const MOCK_FRIENDS: User[] = [
    { ...MOCK_OPPONENT, username: 'FungiFanatic' },
    { ...MOCK_USER, id: 'friend_1', username: 'ShroomSeeker', rank: Rank.EXPERT, avatarUrl: '/avatars/avatar3.png' },
    { ...MOCK_USER, id: 'friend_2', username: 'CapHunter', rank: Rank.PINHEAD, avatarUrl: '/avatars/avatar4.png' },
];

export const MOCK_GAME_HISTORY: GameHistoryEntry[] = [
    { opponent: MOCK_OPPONENT, result: 'VICTORY', xpChange: 50 },
    { opponent: { ...MOCK_USER, username: 'TruffleTrouble' }, result: 'DEFEAT', xpChange: -15 },
    { opponent: { ...MOCK_USER, username: 'MorelMoral' }, result: 'VICTORY', xpChange: 45 },
];
