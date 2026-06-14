export interface MenuItem {
  id: string;
  name: string;
  nameTamil: string;
  category: string;
  image: string;
  description?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const siteContent = {
  branding: {
    name: 'பேக்கரி',
    nameTamil: 'பேக்கரி',
  },
  
  nav: {
    links: [
      { label: 'பற்றி', href: '#about' },
      { label: 'மெனு', href: '#menu' },
      { label: 'எங்களை ஏன் தேர்வு செய்ய வேண்டும்', href: '#why-us' },
      { label: 'தொடர்பு', href: '#contact' },
    ] as NavLink[],
    ctaText: 'அழைக்க',
    ctaPhone: '+91-9876543210',
  },
  
  hero: {
    badge: '🌾 தினசரி புதிதாக சுடப்படுகிறது',
    headline: 'உங்கள் குடும்பத்தின் சிறப்பு தருணங்களுக்கு',
    headlineEmphasis: 'புதிதாக சுடப்பட்ட இனிப்புகள்',
    subtext: 'பாரம்பரிய தமிழ் பேக்கரி கலையில் வேரூன்றிய, ஒவ்வொரு கேக்கும் பேஸ்ட்ரியும் உங்கள் குடும்பத்தின் மகிழ்ச்சிக்காக அன்புடன் தயாரிக்கப்படுகிறது.',
    ctaText: 'முழு மெனுவைப் பார்க்க',
    trustLine: '⭐⭐⭐⭐⭐ தமிழ்நாடு முழுவதும் குடும்பங்களால் நம்பப்படுகிறது',
    heroImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
  },
  
  about: {
    overline: 'எங்களைப் பற்றி',
    heading: 'பாரம்பரியம் மற்றும் புதுமையின் சுவை',
    paragraphs: [
      'தமிழ்நாட்டின் இதயத்தில் இருந்து, ஒவ்வொரு நாளும் புதிதாக சுடப்படும் கேக்குகள், ரொட்டி மற்றும் பாரம்பரிய இனிப்புகளை உங்கள் வீட்டு வாசலுக்கு கொண்டு வருகிறோம்.',
      'உள்ளூர் பொருட்கள், அன்பான கைவினை மற்றும் தலைமுறை தலைமுறையாக கடத்தப்பட்ட ரெசிபிகள் — ஒவ்வொரு கடியிலும் வீட்டின் சுவை.',
    ],
  },
  
  menu: {
    heading: 'எங்கள் விசேஷ மெனு',
    subheading: 'ஒவ்வொரு நாளும் புதிதாக தயாரிக்கப்படும் பாரம்பரிய மற்றும் நவீன இனிப்புகள்',
    categories: [
      { id: 'all', label: 'அனைத்தும்', labelEn: 'All' },
      { id: 'cakes', label: 'கேக்குகள்', labelEn: 'Cakes' },
      { id: 'pastries', label: 'பேஸ்ட்ரிகள்', labelEn: 'Pastries' },
      { id: 'breads', label: 'ரொட்டி', labelEn: 'Breads' },
      { id: 'traditional', label: 'பாரம்பரிய', labelEn: 'Traditional' },
    ],
    items: [
      {
        id: '1',
        name: 'Chocolate Layer Cake',
        nameTamil: 'சாக்லேட் லேயர் கேக்',
        category: 'cakes',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
        description: 'Rich layers of chocolate heaven',
      },
      {
        id: '2',
        name: 'Vanilla Sponge Cake',
        nameTamil: 'வெனிலா ஸ்பாஞ்ச் கேக்',
        category: 'cakes',
        image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
        description: 'Light and fluffy perfection',
      },
      {
        id: '3',
        name: 'Fruit Tart',
        nameTamil: 'பழ டார்ட்',
        category: 'pastries',
        image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80',
        description: 'Fresh seasonal fruits on buttery crust',
      },
      {
        id: '4',
        name: 'Croissant',
        nameTamil: 'குரோசான்ட்',
        category: 'pastries',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
        description: 'Flaky, buttery French classic',
      },
      {
        id: '5',
        name: 'Sourdough Bread',
        nameTamil: 'சௌர்டோ ரொட்டி',
        category: 'breads',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        description: 'Artisan sourdough with perfect crust',
      },
      {
        id: '6',
        name: 'Milk Bread',
        nameTamil: 'பால் ரொட்டி',
        category: 'breads',
        image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80',
        description: 'Soft, pillowy milk bread',
      },
      {
        id: '7',
        name: 'Mysore Pak',
        nameTamil: 'மைசூர் பாக்',
        category: 'traditional',
        image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80',
        description: 'Traditional South Indian sweet',
      },
      {
        id: '8',
        name: 'Badam Halwa',
        nameTamil: 'பாதாம் அல்வா',
        category: 'traditional',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
        description: 'Rich almond halwa',
      },
      {
        id: '9',
        name: 'Red Velvet Cake',
        nameTamil: 'ரெட் வெல்வெட் கேக்',
        category: 'cakes',
        image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80',
        description: 'Classic red velvet with cream cheese',
      },
    ] as MenuItem[],
  },
  
  whyUs: {
    heading: 'எங்களை ஏன் தேர்வு செய்ய வேண்டும்',
    subheading: 'ஒவ்வொரு கேக்கும் அன்புடன், ஒவ்வொரு ரொட்டியும் ஆர்வத்துடன்',
    features: [
      {
        icon: 'sunrise',
        title: 'தினசரி புதிதாக',
        description: 'ஒவ்வொரு நாள் அதிகாலையிலும், எங்கள் சமையல்காரர்கள் புதிய பொருட்களுடன் சுடத் தொடங்குகிறார்கள். நேற்றைய உணவு கிடையாது — உங்களுக்கு புதிய சிறந்த உணவு மட்டுமே.',
      },
      {
        icon: 'sprout',
        title: 'உள்ளூர் பொருட்கள்',
        description: 'நாங்கள் உள்ளூர் விவசாயிகளிடமிருந்து சிறந்த மாவு, பால் மற்றும் பழங்களை வாங்குகிறோம். எங்கள் சமூகத்தை ஆதரிக்கிறோம், அதே நேரத்தில் உங்களுக்கு புதிய சுவையை வழங்குகிறோம்.',
      },
      {
        icon: 'heart',
        title: 'அன்புடன் தயாரிக்கப்படுகிறது',
        description: 'ஒவ்வொரு ரெசிபியும் தலைமுறைகளாக வழங்கப்பட்டு, கவனத்துடன் செம்மைப்படுத்தப்பட்டுள்ளது. நாங்கள் ஒவ்வொரு கேக்கையும் உங்கள் குடும்பத்தினருக்காக செய்வது போல் செய்கிறோம் — ஏனென்றால் நீங்கள் எங்கள் குடும்பம்.',
      },
    ] as Feature[],
  },
  
  contact: {
    heading: 'எங்களை சந்திக்க வாருங்கள்',
    subheading: 'புதிதாக சுடப்பட்ட மணம் உங்களை வழிநடத்தட்டும்',
    location: {
      title: 'இடம்',
      address: '123 மெயின் ஸ்ட்ரீட்',
      city: 'கோயம்புத்தூர், தமிழ்நாடு 641001',
    },
    hours: {
      title: 'நேரம்',
      weekdays: 'திங்கள் - சனி: காலை 7:00 - இரவு 8:00',
      sunday: 'ஞாயிறு: காலை 8:00 - மாலை 6:00',
    },
    whatsapp: {
      heading: 'இப்போது ஆர்டர் செய்யுங்கள்',
      description: 'WhatsApp மூலம் எங்களுக்கு செய்தி அனுப்பவும். நாங்கள் உங்கள் சிறப்பு ஆர்டர்களை எடுத்துக் கொள்ளவும், விசாரணைகளுக்கு பதிலளிக்கவும் தயாராக இருக்கிறோம்.',
      buttonText: 'WhatsApp இல் செய்தி அனுப்பவும்',
      phone: '+919876543210',
    },
  },
  
  footer: {
    copyright: '© 2024 பேக்கரி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    backToTop: 'மேலே செல்',
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
    },
  },
} as const;
