export const IME_APLIKACIJE = 'WineBox Studio'

export const RouteNames = {
    HOME: '/',
    AMBALAZA: '/ambalaza',
    AMBALAZA_NOVA: '/ambalaza/nova',
    AMBALAZA_PROMJENA: '/ambalaza/:sifra'
}

export const BROJ_BOCA = [1, 2, 3]

export const FORMATI_BOCE = [
    'Bordeaux 750ml',
    'Burgundy 750ml',
    'Champagne 750ml',
    'Riesling 750ml',
    'Magnum 1,5L',
    'Demi 375ml',
    'Bag-in-Box 3L/5L'
]

export const MATERIJALI = [
    'Kraft karton',
    'Bijeli karton',
    'Crni karton'
]

export const ZAVRSNE_OBRADE = [
    'Mat',
    'Sjaj',
    'Zlatotisak'
]

export const VINARIJE = [
    'Krauthaker',
    'Korak',
    'Grgić',
    'Badel 1862',
    'Kutjevo d.d.',
    'Iločki podrumi',
    'Tomić',
    'Miloš',
    'Bura-Mrgudić',
    'Grabovac',
    'Bibich',
    'Kovačević',
    'Saints Hills',
    'Roxanich',
    'Clai',
    'Benvenuti',
    'Matošević',
    'Radovan',
    'Kozlović',
    'Piquentum'
]

// Cjenik za izračun cijene
export const CJENIK = {
    brojBoca: { 1: 2.00, 2: 3.50, 3: 5.00 },
    materijal: { 'Kraft karton': 0.00, 'Bijeli karton': 0.50, 'Crni karton': 1.00 },
    zavrsnaObrada: { 'Mat': 0.00, 'Sjaj': 0.50, 'Zlatotisak': 1.50 },
    formatBoce: {
        'Bordeaux 750ml': 0.00,
        'Burgundy 750ml': 0.00,
        'Champagne 750ml': 0.20,
        'Riesling 750ml': 0.00,
        'Magnum 1,5L': 1.00,
        'Demi 375ml': -0.30,
        'Bag-in-Box 3L/5L': 0.50
    }
}

export function izracunajCijenu(brojBoca, materijal, zavrsnaObrada, formatBoce, kolicina) {
    if (!brojBoca || !materijal || !zavrsnaObrada || !formatBoce || !kolicina) return 0
    const baza = CJENIK.brojBoca[brojBoca] || 0
    const mat = CJENIK.materijal[materijal] || 0
    const obrada = CJENIK.zavrsnaObrada[zavrsnaObrada] || 0
    const format = CJENIK.formatBoce[formatBoce] || 0
    return ((baza + mat + obrada + format) * kolicina).toFixed(2)
}
