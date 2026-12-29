// Sample content for the design. Dishes and prices are placeholders until Milan sends its menu.
const U = (id, w = 600) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
const PHOTO = {
  tikka: 'photo-1567188040759-fb8a883dc6d8', paneer: 'photo-1631452180519-c014fe946bc7',
  chole: 'photo-1788602564560-9bcbf0f9acb6', dosa: 'photo-1668236543090-82eba5ee5976',
  jamun: 'photo-1695568180070-8b5acead5cf4', counter: 'photo-1758910536889-43ce7b3199fd',
  ladoo: 'photo-1695568181747-f54dff1d4654', thali: 'photo-1589778655375-3e622a9fc91c',
  samosa: 'photo-1601050690597-df0568f70950', noodles: 'photo-1585032226651-759b368d7246',
  dal: 'photo-1736680056444-02b10f16a245', jalebi: 'photo-1778448806852-db6a837fa98f',
  lassi: 'photo-1692620609860-be6717812f71', room: 'photo-1517248135467-4c7edcad34c4',
  naan: 'photo-1697155406014-04dc649b0953'
};
const DISH = [
  ['chole', 'Chole Bhature', 'Two bhature, chole, onion, pickle', 140],
  ['dosa', 'Masala Dosa', 'Potato filling, sambar, two chutneys', 130],
  ['paneer', 'Paneer Butter Masala', 'Tomato and butter gravy', 240],
  ['tikka', 'Paneer Tikka', 'Six pieces from the tandoor', 220],
  ['thali', 'Special Thali', 'Dal, paneer, sabzi, breads, rice, sweet', 260],
  ['noodles', 'Veg Hakka Noodles', 'Wok-tossed with vegetables', 160],
  ['samosa', 'Samosa (2 pc)', 'With green and tamarind chutney', 40],
  ['lassi', 'Sweet Lassi', 'Thick, served chilled', 80]
];
