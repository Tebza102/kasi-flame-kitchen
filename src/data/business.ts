export const business = {
  name: 'Kasi Flame Kitchen',
  slogan: 'Hot Meals. Big Flavour. Local Love.',
  phoneDisplay: '073 045 6230',
  phoneRaw: '+27730456230',
  whatsappMessage: 'Hi Kasi Flame Kitchen! I would like to place an order.',
  serviceArea: 'Soweto & nearby areas',
  address: 'Serving from Orlando West, Soweto',
  mapQuery: 'Orlando West Soweto',
  hours: [
    ['Monday - Thursday', '10:00 - 19:00'],
    ['Friday - Saturday', '10:00 - 21:00'],
    ['Sunday', '11:00 - 18:00'],
  ],
  socials: {
    facebook: 'https://www.facebook.com/',
    whatsapp: 'https://wa.me/27730456230',
    google: 'https://www.google.com/maps/search/?api=1&query=Orlando%20West%20Soweto',
  },
}

export const menu = [
  { category: 'Kota Combos', items: [['Classic Kota', 'R35'], ['Cheese Kota', 'R45'], ['Full House Kota', 'R60']], image: '/images/full-house-kota.jpg', tag: 'Best seller' },
  { category: 'Burgers', items: [['Beef Burger', 'R38'], ['Burger & Chips', 'R55']], image: '/images/burger-chips.jpg', tag: 'Flame grilled' },
  { category: 'Chips & Sides', items: [['Russian & Chips', 'R40'], ['Family Chips', 'R45']], accent: 'chips' },
  { category: 'Plates', items: [['Chicken Plate', 'R65'], ['Pap & Wors Plate', 'R60']], image: '/images/chicken-plate.jpg', tag: 'Proper meal' },
  { category: 'Drinks', items: [['440ml Cold Drink', 'R15'], ['2L Cold Drink', 'R30']], accent: 'drinks' },
  { category: 'Weekend Specials', items: [['Weekend Combo', 'R75'], ['Family Feast', 'R180']], accent: 'special', tag: 'Fri - Sun' },
]

export const whatsappUrl = (message = business.whatsappMessage) =>
  `https://api.whatsapp.com/send/?phone=${business.phoneRaw.replace('+', '')}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`
