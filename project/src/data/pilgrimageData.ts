// Comprehensive Indian Pilgrimage Cities Data

export interface PilgrimageCity {
  id: string;
  name: string;
  state: string;
  category: 'hindu' | 'buddhist' | 'sikh' | 'islamic' | 'jain' | 'christian' | 'multi-faith';
  religiousSignificance: string;
  historicalImportance: string;
  primaryDeities: string[];
  majorSites: {
    name: string;
    description: string;
    significance: string;
  }[];
  majorFestivals: {
    name: string;
    period: string;
    description: string;
  }[];
  bestTimeToVisit: {
    months: string;
    weather: string;
  };
  uniqueCustoms: string[];
  rituals: string[];
  nearestAirport: string;
  nearestRailway: string;
  duration: string;
  difficulty: 'easy' | 'moderate' | 'challenging';
  image: string;
}

export interface PilgrimagePackage {
  id: string;
  title: string;
  description: string;
  cities: string[];
  duration: number;
  price: number;
  category: 'hindu' | 'buddhist' | 'sikh' | 'islamic' | 'jain' | 'christian' | 'multi-faith';
  difficulty: 'easy' | 'moderate' | 'challenging';
  spiritualTheme: string;
  highlights: string[];
  inclusions: string[];
  groupSize: string;
  image: string;
}

export const PILGRIMAGE_CITIES: PilgrimageCity[] = [
  {
    id: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    category: 'hindu',
    religiousSignificance: 'One of the oldest continuously inhabited cities in the world and the spiritual capital of India. Considered the holiest city in Hinduism where Lord Shiva resides.',
    historicalImportance: 'Dating back over 3000 years, Varanasi has been a center of learning, culture, and spirituality. Buddha gave his first sermon at nearby Sarnath.',
    primaryDeities: ['Lord Shiva', 'Goddess Ganga', 'Lord Vishwanath'],
    majorSites: [
      {
        name: 'Kashi Vishwanath Temple',
        description: 'One of the twelve Jyotirlingas dedicated to Lord Shiva',
        significance: 'Most sacred temple in Varanasi, believed to grant moksha'
      },
      {
        name: 'Dashashwamedh Ghat',
        description: 'Main ghat where the famous Ganga Aarti takes place',
        significance: 'Witness to daily evening prayers and spiritual ceremonies'
      },
      {
        name: 'Manikarnika Ghat',
        description: 'Primary cremation ghat of Varanasi',
        significance: 'Believed that dying here grants immediate liberation'
      }
    ],
    majorFestivals: [
      {
        name: 'Mahashivratri',
        period: 'February/March',
        description: 'Grand celebration dedicated to Lord Shiva with night-long prayers'
      },
      {
        name: 'Ganga Aarti',
        period: 'Daily Evening',
        description: 'Spectacular prayer ceremony performed at the ghats'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Pleasant and cool weather ideal for spiritual activities'
    },
    uniqueCustoms: [
      'Taking holy dip in River Ganga at sunrise',
      'Offering prayers at multiple ghats',
      'Participating in evening Ganga Aarti',
      'Visiting temples barefoot'
    ],
    rituals: [
      'Ganga Aarti ceremony',
      'Rudrabhishek at Vishwanath Temple',
      'Panchganga Ghat prayers',
      'Sandhya Aarti participation'
    ],
    nearestAirport: 'Lal Bahadur Shastri Airport (22 km)',
    nearestRailway: 'Varanasi Junction',
    duration: '3-4 days',
    difficulty: 'moderate',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'haridwar',
    name: 'Haridwar',
    state: 'Uttarakhand',
    category: 'hindu',
    religiousSignificance: 'Gateway to the gods and one of the seven holiest places in Hinduism. The Ganges enters the plains here.',
    historicalImportance: 'Ancient city mentioned in Hindu scriptures, hosting the Kumbh Mela every 12 years.',
    primaryDeities: ['Goddess Ganga', 'Lord Vishnu', 'Lord Shiva'],
    majorSites: [
      {
        name: 'Har Ki Pauri',
        description: 'Sacred ghat where Ganga Aarti is performed daily',
        significance: 'Footprint of Lord Vishnu is believed to be imprinted here'
      },
      {
        name: 'Chandi Devi Temple',
        description: 'Temple dedicated to Goddess Chandi atop Neel Parvat',
        significance: 'One of the Panch Tirth within Haridwar'
      },
      {
        name: 'Mansa Devi Temple',
        description: 'Temple dedicated to wish-fulfilling goddess',
        significance: 'Accessible by cable car, grants devotees their wishes'
      }
    ],
    majorFestivals: [
      {
        name: 'Kumbh Mela',
        period: 'Every 12 years',
        description: 'Largest religious gathering in the world'
      },
      {
        name: 'Kanwar Yatra',
        period: 'July/August',
        description: 'Pilgrimage where devotees carry Ganga water to Shiva temples'
      }
    ],
    bestTimeToVisit: {
      months: 'October to April',
      weather: 'Pleasant weather suitable for temple visits and river activities'
    },
    uniqueCustoms: [
      'Taking holy dip at Har Ki Pauri',
      'Offering prayers with diyas at Ganga',
      'Feeding fish in the river',
      'Collecting Ganga water in containers'
    ],
    rituals: [
      'Ganga Aarti at sunset',
      'Morning prayers at ghats',
      'Rudrabhishek ceremonies',
      'Pitra Paksha rituals'
    ],
    nearestAirport: 'Jolly Grant Airport, Dehradun (35 km)',
    nearestRailway: 'Haridwar Railway Station',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg'
  },
  {
    id: 'amritsar',
    name: 'Amritsar',
    state: 'Punjab',
    category: 'sikh',
    religiousSignificance: 'Home to the Golden Temple, the holiest shrine in Sikhism and spiritual center of the Sikh faith.',
    historicalImportance: 'Founded by Guru Ram Das in 1577, center of Sikh culture and history.',
    primaryDeities: ['Guru Nanak', 'Guru Granth Sahib', 'Waheguru'],
    majorSites: [
      {
        name: 'Golden Temple (Harmandir Sahib)',
        description: 'Most sacred Sikh temple covered in gold',
        significance: 'Central place of worship for Sikhs worldwide'
      },
      {
        name: 'Jallianwala Bagh',
        description: 'Memorial of 1919 massacre',
        significance: 'Historical site commemorating freedom struggle'
      },
      {
        name: 'Akal Takht',
        description: 'Highest political institution of Sikhs',
        significance: 'Seat of Sikh religious authority'
      }
    ],
    majorFestivals: [
      {
        name: 'Guru Nanak Jayanti',
        period: 'November',
        description: 'Birthday celebration of Guru Nanak with grand processions'
      },
      {
        name: 'Baisakhi',
        period: 'April',
        description: 'Sikh New Year and harvest festival'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Cool and pleasant weather ideal for temple visits'
    },
    uniqueCustoms: [
      'Covering head before entering Gurudwara',
      'Participating in community kitchen (Langar)',
      'Walking barefoot in temple complex',
      'Offering prayers at Guru Granth Sahib'
    ],
    rituals: [
      'Attending morning prayers (Asa di Var)',
      'Participating in evening prayers',
      'Serving in community kitchen',
      'Taking holy dip in Amrit Sarovar'
    ],
    nearestAirport: 'Sri Guru Ram Dass Jee International Airport (11 km)',
    nearestRailway: 'Amritsar Railway Station',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg'
  },
  {
    id: 'bodh-gaya',
    name: 'Bodh Gaya',
    state: 'Bihar',
    category: 'buddhist',
    religiousSignificance: 'The place where Buddha attained enlightenment under the Bodhi Tree, making it the most sacred site in Buddhism.',
    historicalImportance: 'Archaeological evidence dates the site to 3rd century BCE, with continuous Buddhist presence.',
    primaryDeities: ['Buddha', 'Bodhisattvas', 'Tara'],
    majorSites: [
      {
        name: 'Mahabodhi Temple',
        description: 'UNESCO World Heritage site marking Buddha\'s enlightenment',
        significance: 'Most sacred Buddhist temple in the world'
      },
      {
        name: 'Bodhi Tree',
        description: 'Descendant of the original tree under which Buddha meditated',
        significance: 'Sacred spot of Buddha\'s enlightenment'
      },
      {
        name: 'Vajrasana',
        description: 'Diamond throne where Buddha sat during enlightenment',
        significance: 'Exact spot of Buddha\'s awakening'
      }
    ],
    majorFestivals: [
      {
        name: 'Buddha Purnima',
        period: 'May',
        description: 'Celebration of Buddha\'s birth, enlightenment, and death'
      },
      {
        name: 'Bodhi Day',
        period: 'December',
        description: 'Commemoration of Buddha\'s enlightenment'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Cool and dry weather perfect for meditation and temple visits'
    },
    uniqueCustoms: [
      'Circumambulating the Mahabodhi Temple',
      'Meditating under the Bodhi Tree',
      'Offering flowers and incense',
      'Participating in group meditation sessions'
    ],
    rituals: [
      'Morning meditation sessions',
      'Chanting Buddhist mantras',
      'Offering prayers to Buddha',
      'Walking meditation around temple'
    ],
    nearestAirport: 'Gaya Airport (12 km)',
    nearestRailway: 'Gaya Railway Station (16 km)',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg'
  },
  {
    id: 'mathura',
    name: 'Mathura',
    state: 'Uttar Pradesh',
    category: 'hindu',
    religiousSignificance: 'Birthplace of Lord Krishna, one of the most revered deities in Hinduism.',
    historicalImportance: 'Ancient city mentioned in Hindu epics, center of Krishna worship for over 2000 years.',
    primaryDeities: ['Lord Krishna', 'Radha', 'Balarama'],
    majorSites: [
      {
        name: 'Krishna Janmabhoomi Temple',
        description: 'Temple built at the exact birthplace of Lord Krishna',
        significance: 'Most sacred site for Krishna devotees'
      },
      {
        name: 'Dwarkadhish Temple',
        description: 'Beautiful temple dedicated to Lord Krishna',
        significance: 'Major pilgrimage site with elaborate rituals'
      },
      {
        name: 'Vishram Ghat',
        description: 'Sacred ghat on the Yamuna River',
        significance: 'Where Krishna rested after killing Kansa'
      }
    ],
    majorFestivals: [
      {
        name: 'Janmashtami',
        period: 'August/September',
        description: 'Grand celebration of Krishna\'s birthday'
      },
      {
        name: 'Holi',
        period: 'March',
        description: 'Festival of colors celebrated with great enthusiasm'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Pleasant weather ideal for temple visits and festivals'
    },
    uniqueCustoms: [
      'Participating in Krishna Leela performances',
      'Offering makhan (butter) to Krishna',
      'Singing bhajans and kirtans',
      'Taking part in Govardhan Parikrama'
    ],
    rituals: [
      'Mangala Aarti at dawn',
      'Bhog offering to Krishna',
      'Evening Aarti ceremonies',
      'Parikrama of holy sites'
    ],
    nearestAirport: 'Agra Airport (60 km)',
    nearestRailway: 'Mathura Junction',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'vrindavan',
    name: 'Vrindavan',
    state: 'Uttar Pradesh',
    category: 'hindu',
    religiousSignificance: 'Sacred town where Lord Krishna spent his childhood, filled with temples and spiritual significance.',
    historicalImportance: 'Ancient town mentioned in Hindu scriptures, rediscovered by Chaitanya Mahaprabhu in 16th century.',
    primaryDeities: ['Lord Krishna', 'Radha', 'Gopala'],
    majorSites: [
      {
        name: 'Banke Bihari Temple',
        description: 'Most famous temple in Vrindavan dedicated to Krishna',
        significance: 'Known for the playful deity of Krishna'
      },
      {
        name: 'ISKCON Temple',
        description: 'International temple promoting Krishna consciousness',
        significance: 'Modern temple with global spiritual significance'
      },
      {
        name: 'Radha Raman Temple',
        description: 'Ancient temple with self-manifested Krishna deity',
        significance: 'One of the seven temples of Thakur of Vrindavan'
      }
    ],
    majorFestivals: [
      {
        name: 'Radhashtami',
        period: 'August/September',
        description: 'Celebration of Radha\'s appearance day'
      },
      {
        name: 'Kartik Purnima',
        period: 'November',
        description: 'Sacred month celebrations with special prayers'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Cool and pleasant weather perfect for temple hopping'
    },
    uniqueCustoms: [
      'Participating in Raas Leela performances',
      'Offering flowers to Radha-Krishna',
      'Chanting Hare Krishna mantra',
      'Taking part in temple festivals'
    ],
    rituals: [
      'Mangala Aarti participation',
      'Bhajan and kirtan sessions',
      'Parikrama of Vrindavan',
      'Offering prayers at multiple temples'
    ],
    nearestAirport: 'Agra Airport (65 km)',
    nearestRailway: 'Mathura Junction (15 km)',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'ayodhya',
    name: 'Ayodhya',
    state: 'Uttar Pradesh',
    category: 'hindu',
    religiousSignificance: 'Birthplace of Lord Rama, one of the most important pilgrimage sites for Hindus.',
    historicalImportance: 'Ancient capital of Kosala kingdom, mentioned in Ramayana and other Hindu scriptures.',
    primaryDeities: ['Lord Rama', 'Sita', 'Hanuman'],
    majorSites: [
      {
        name: 'Ram Janmabhoomi Temple',
        description: 'Temple at the birthplace of Lord Rama',
        significance: 'Most sacred site for Rama devotees'
      },
      {
        name: 'Hanuman Garhi',
        description: 'Hilltop temple dedicated to Hanuman',
        significance: 'Believed to be the residence of Hanuman'
      },
      {
        name: 'Kanak Bhawan',
        description: 'Palace temple gifted to Sita by Kaikeyi',
        significance: 'Beautiful temple with golden decorations'
      }
    ],
    majorFestivals: [
      {
        name: 'Ram Navami',
        period: 'March/April',
        description: 'Grand celebration of Lord Rama\'s birthday'
      },
      {
        name: 'Diwali',
        period: 'October/November',
        description: 'Celebration of Rama\'s return to Ayodhya'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Pleasant weather suitable for temple visits and spiritual activities'
    },
    uniqueCustoms: [
      'Participating in Ram Katha recitations',
      'Offering prayers at Saryu River',
      'Visiting all 84 kos parikrama sites',
      'Chanting Ram Naam'
    ],
    rituals: [
      'Morning prayers at Ram Janmabhoomi',
      'Aarti ceremonies at temples',
      'Saryu River bath',
      'Parikrama of holy sites'
    ],
    nearestAirport: 'Lucknow Airport (130 km)',
    nearestRailway: 'Ayodhya Railway Station',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'tirupati',
    name: 'Tirupati',
    state: 'Andhra Pradesh',
    category: 'hindu',
    religiousSignificance: 'Home to the famous Tirumala Venkateswara Temple, one of the richest and most visited temples in the world.',
    historicalImportance: 'Ancient temple with references dating back to 300 CE, mentioned in various Puranas.',
    primaryDeities: ['Lord Venkateswara', 'Goddess Padmavati', 'Lord Vishnu'],
    majorSites: [
      {
        name: 'Tirumala Venkateswara Temple',
        description: 'Main temple dedicated to Lord Venkateswara',
        significance: 'One of the richest temples in the world'
      },
      {
        name: 'Padmavati Temple',
        description: 'Temple dedicated to Goddess Padmavati',
        significance: 'Consort of Lord Venkateswara'
      },
      {
        name: 'Kapila Theertham',
        description: 'Sacred waterfall and temple',
        significance: 'Associated with sage Kapila'
      }
    ],
    majorFestivals: [
      {
        name: 'Brahmotsavam',
        period: 'September/October',
        description: 'Nine-day annual festival with grand celebrations'
      },
      {
        name: 'Vaikunta Ekadashi',
        period: 'December/January',
        description: 'Special darshan through Vaikunta Dwaram'
      }
    ],
    bestTimeToVisit: {
      months: 'September to February',
      weather: 'Pleasant weather ideal for temple visits and climbing'
    },
    uniqueCustoms: [
      'Offering hair as donation (Mundan)',
      'Climbing steps to reach temple',
      'Offering laddu prasadam',
      'Taking special darshan tickets'
    ],
    rituals: [
      'Suprabhatam morning prayers',
      'Archana and special poojas',
      'Darshan of Lord Venkateswara',
      'Pradakshina around temple'
    ],
    nearestAirport: 'Tirupati Airport (15 km)',
    nearestRailway: 'Tirupati Railway Station',
    duration: '2-3 days',
    difficulty: 'moderate',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'dwarka',
    name: 'Dwarka',
    state: 'Gujarat',
    category: 'hindu',
    religiousSignificance: 'One of the four Char Dham pilgrimage sites, believed to be the ancient kingdom of Lord Krishna.',
    historicalImportance: 'Ancient city mentioned in Mahabharata, archaeological excavations reveal underwater ruins.',
    primaryDeities: ['Lord Krishna', 'Dwarkadhish', 'Rukmini'],
    majorSites: [
      {
        name: 'Dwarkadhish Temple',
        description: 'Main temple dedicated to Lord Krishna',
        significance: 'One of the 108 Divya Desams'
      },
      {
        name: 'Rukmini Devi Temple',
        description: 'Temple dedicated to Krishna\'s consort',
        significance: 'Beautiful temple with intricate carvings'
      },
      {
        name: 'Bet Dwarka',
        description: 'Island temple accessible by boat',
        significance: 'Original residence of Lord Krishna'
      }
    ],
    majorFestivals: [
      {
        name: 'Janmashtami',
        period: 'August/September',
        description: 'Grand celebration of Krishna\'s birthday'
      },
      {
        name: 'Sharad Purnima',
        period: 'October',
        description: 'Festival celebrating Krishna\'s Raas Leela'
      }
    ],
    bestTimeToVisit: {
      months: 'October to March',
      weather: 'Pleasant weather suitable for temple visits and sea activities'
    },
    uniqueCustoms: [
      'Taking boat ride to Bet Dwarka',
      'Offering prayers at Gomti Ghat',
      'Participating in Krishna Leela',
      'Collecting sacred sand from beach'
    ],
    rituals: [
      'Mangala Aarti at dawn',
      'Abhishek ceremonies',
      'Evening Aarti at temple',
      'Pradakshina of temple complex'
    ],
    nearestAirport: 'Jamnagar Airport (137 km)',
    nearestRailway: 'Dwarka Railway Station',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'puri',
    name: 'Puri',
    state: 'Odisha',
    category: 'hindu',
    religiousSignificance: 'One of the four Char Dham sites, home to the famous Jagannath Temple and annual Rath Yatra.',
    historicalImportance: 'Ancient temple city with the Jagannath Temple dating back to 12th century.',
    primaryDeities: ['Lord Jagannath', 'Balabhadra', 'Subhadra'],
    majorSites: [
      {
        name: 'Jagannath Temple',
        description: 'Main temple dedicated to Lord Jagannath',
        significance: 'One of the four Char Dham pilgrimage sites'
      },
      {
        name: 'Golden Beach',
        description: 'Sacred beach for ritual baths',
        significance: 'Purification before temple visit'
      },
      {
        name: 'Gundicha Temple',
        description: 'Temple where deities stay during Rath Yatra',
        significance: 'Aunt\'s house of Lord Jagannath'
      }
    ],
    majorFestivals: [
      {
        name: 'Rath Yatra',
        period: 'June/July',
        description: 'Famous chariot festival with massive procession'
      },
      {
        name: 'Snana Purnima',
        period: 'May/June',
        description: 'Bathing ceremony of the deities'
      }
    ],
    bestTimeToVisit: {
      months: 'October to February',
      weather: 'Pleasant weather ideal for temple visits and beach activities'
    },
    uniqueCustoms: [
      'Taking holy bath at Golden Beach',
      'Participating in Rath Yatra',
      'Offering Mahaprasad at temple',
      'Visiting during Chandan Yatra'
    ],
    rituals: [
      'Mangala Aarti participation',
      'Darshan of Lord Jagannath',
      'Offering prayers at beach',
      'Pradakshina around temple'
    ],
    nearestAirport: 'Bhubaneswar Airport (60 km)',
    nearestRailway: 'Puri Railway Station',
    duration: '2-3 days',
    difficulty: 'easy',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  }
];

export const PILGRIMAGE_PACKAGES: PilgrimagePackage[] = [
  {
    id: 'char-dham-yatra',
    title: 'Complete Char Dham Yatra',
    description: 'Sacred journey covering all four Char Dham sites - Badrinath, Kedarnath, Gangotri, and Yamunotri in the Himalayas.',
    cities: ['badrinath', 'kedarnath', 'gangotri', 'yamunotri'],
    duration: 12,
    price: 45000,
    category: 'hindu',
    difficulty: 'challenging',
    spiritualTheme: 'Ultimate spiritual purification and moksha',
    highlights: [
      'Visit all four sacred Char Dham temples',
      'Helicopter services available for Kedarnath',
      'Guided spiritual discourses',
      'Sacred river ceremonies',
      'Mountain trekking experience'
    ],
    inclusions: [
      'Accommodation in dharamshalas/hotels',
      'All meals (vegetarian)',
      'Transportation by tempo traveler',
      'Professional guide',
      'Temple entry fees',
      'Emergency medical support'
    ],
    groupSize: '15-20 pilgrims',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'krishna-circuit',
    title: 'Krishna Devotion Circuit',
    description: 'Spiritual journey through the life of Lord Krishna covering Mathura, Vrindavan, and Dwarka.',
    cities: ['mathura', 'vrindavan', 'dwarka'],
    duration: 8,
    price: 28000,
    category: 'hindu',
    difficulty: 'easy',
    spiritualTheme: 'Divine love and devotion to Lord Krishna',
    highlights: [
      'Visit Krishna\'s birthplace in Mathura',
      'Experience Vrindavan\'s spiritual atmosphere',
      'Boat ride to Bet Dwarka',
      'Participate in Krishna Leela performances',
      'Attend Mangala Aarti ceremonies'
    ],
    inclusions: [
      '3-star hotel accommodation',
      'All vegetarian meals',
      'AC transportation',
      'Temple guide services',
      'Cultural program tickets',
      'Prasadam from all temples'
    ],
    groupSize: '20-25 pilgrims',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'golden-triangle-spiritual',
    title: 'Golden Triangle Spiritual Journey',
    description: 'Combine spirituality with heritage visiting Varanasi, Haridwar, and Rishikesh.',
    cities: ['varanasi', 'haridwar', 'rishikesh'],
    duration: 7,
    price: 22000,
    category: 'hindu',
    difficulty: 'moderate',
    spiritualTheme: 'Ganga worship and spiritual awakening',
    highlights: [
      'Ganga Aarti at Dashashwamedh Ghat',
      'Yoga and meditation sessions in Rishikesh',
      'Holy dip at Har Ki Pauri',
      'Visit to Beatles Ashram',
      'Spiritual discourses by learned gurus'
    ],
    inclusions: [
      'Heritage hotel stays',
      'Sattvic meals',
      'Private transportation',
      'Yoga instructor',
      'Spiritual guide',
      'River rafting (optional)'
    ],
    groupSize: '12-18 pilgrims',
    image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg'
  },
  {
    id: 'buddhist-enlightenment',
    title: 'Buddhist Enlightenment Trail',
    description: 'Follow Buddha\'s footsteps through Bodh Gaya, Sarnath, and other significant Buddhist sites.',
    cities: ['bodh-gaya', 'sarnath', 'rajgir', 'nalanda'],
    duration: 6,
    price: 18000,
    category: 'buddhist',
    difficulty: 'easy',
    spiritualTheme: 'Path to enlightenment and inner peace',
    highlights: [
      'Meditation under the Bodhi Tree',
      'Visit to Mahabodhi Temple',
      'Explore ancient Nalanda University ruins',
      'Attend Buddhist prayer ceremonies',
      'Learn Buddhist philosophy'
    ],
    inclusions: [
      'Comfortable hotel accommodation',
      'Vegetarian/Vegan meals',
      'AC coach transportation',
      'Buddhist scholar guide',
      'Meditation sessions',
      'Entry fees to all sites'
    ],
    groupSize: '15-20 pilgrims',
    image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg'
  },
  {
    id: 'sikh-heritage',
    title: 'Sikh Heritage and Faith Journey',
    description: 'Explore Sikh history and spirituality through Amritsar, Anandpur Sahib, and other Gurudwaras.',
    cities: ['amritsar', 'anandpur-sahib', 'patna-sahib'],
    duration: 5,
    price: 15000,
    category: 'sikh',
    difficulty: 'easy',
    spiritualTheme: 'Sikh values of service, equality, and devotion',
    highlights: [
      'Golden Temple darshan and seva',
      'Participate in Langar service',
      'Visit birthplace of Guru Gobind Singh',
      'Attend Gurbani kirtan sessions',
      'Learn about Sikh history and values'
    ],
    inclusions: [
      'Gurudwara accommodation',
      'Langar meals',
      'Comfortable transportation',
      'Sikh history guide',
      'Cultural programs',
      'Kada and Rumala as prasad'
    ],
    groupSize: '20-30 pilgrims',
    image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg'
  },
  {
    id: 'south-indian-temples',
    title: 'South Indian Temple Circuit',
    description: 'Magnificent temple architecture and spirituality tour covering Tirupati, Madurai, and Rameswaram.',
    cities: ['tirupati', 'madurai', 'rameswaram', 'kanchipuram'],
    duration: 9,
    price: 32000,
    category: 'hindu',
    difficulty: 'moderate',
    spiritualTheme: 'Dravidian temple culture and devotion',
    highlights: [
      'Darshan at Tirumala Venkateswara Temple',
      'Witness Meenakshi Temple ceremonies',
      'Sacred bath at Rameswaram',
      'Explore ancient Kanchipuram temples',
      'Experience classical South Indian culture'
    ],
    inclusions: [
      '4-star hotel accommodation',
      'South Indian vegetarian cuisine',
      'AC coach with guide',
      'VIP darshan arrangements',
      'Cultural performances',
      'Temple prasadam'
    ],
    groupSize: '18-25 pilgrims',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'jain-tirtha-yatra',
    title: 'Jain Tirtha Pilgrimage',
    description: 'Sacred Jain pilgrimage covering Palitana, Mount Abu, and other important Jain temples.',
    cities: ['palitana', 'mount-abu', 'ranakpur', 'shravanabelagola'],
    duration: 8,
    price: 25000,
    category: 'jain',
    difficulty: 'challenging',
    spiritualTheme: 'Non-violence, truth, and spiritual liberation',
    highlights: [
      'Climb 3800 steps to Palitana temples',
      'Visit Dilwara Temples in Mount Abu',
      'Explore Ranakpur\'s architectural marvel',
      'Witness Bahubali statue at Shravanabelagola',
      'Participate in Jain prayer ceremonies'
    ],
    inclusions: [
      'Jain dharamshala accommodation',
      'Pure Jain vegetarian meals',
      'Transportation with rest stops',
      'Jain scholar guide',
      'Temple entry permissions',
      'Medical support for climbing'
    ],
    groupSize: '12-15 pilgrims',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  },
  {
    id: 'divine-feminine',
    title: 'Divine Feminine Shakti Yatra',
    description: 'Worship the Divine Mother through famous Devi temples and Shakti Peethas across India.',
    cities: ['vaishno-devi', 'kamakhya', 'kanyakumari', 'ambaji'],
    duration: 10,
    price: 38000,
    category: 'hindu',
    difficulty: 'challenging',
    spiritualTheme: 'Divine feminine energy and mother worship',
    highlights: [
      'Trek to Vaishno Devi cave temple',
      'Visit Kamakhya Temple in Assam',
      'Sunrise at Kanyakumari',
      'Ambaji Temple darshan',
      'Participate in Devi Aarti ceremonies'
    ],
    inclusions: [
      'Hotel and dharamshala stays',
      'Vegetarian meals',
      'Transportation including flights',
      'Trekking support at Vaishno Devi',
      'Professional guide',
      'Emergency medical kit'
    ],
    groupSize: '15-20 pilgrims',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
  }
];