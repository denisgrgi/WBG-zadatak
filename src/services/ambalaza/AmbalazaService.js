import { ambalaza } from './AmbalazaPodaci'

// 1/4 Read od CRUD
async function get() {
    return { data: [...ambalaza] }
}

async function getBySifra(sifra) {
    return { data: ambalaza.find(a => a.sifra === parseInt(sifra)) }
}

// 2/4 Create od CRUD
async function dodaj(zapis) {
    if (ambalaza.length === 0) {
        zapis.sifra = 1
    } else {
        zapis.sifra = ambalaza[ambalaza.length - 1].sifra + 1
    }
    ambalaza.push(zapis)
}

// 3/4 Update od CRUD
async function promjeni(sifra, zapis) {
    const index = nadiIndex(sifra)
    ambalaza[index] = { ...ambalaza[index], ...zapis }
}

function nadiIndex(sifra) {
    return ambalaza.findIndex(a => a.sifra === parseInt(sifra))
}

// 4/4 Delete od CRUD
async function obrisi(sifra) {
    const index = nadiIndex(sifra)
    ambalaza.splice(index, 1)
}

export default {
    get,
    getBySifra,
    dodaj,
    promjeni,
    obrisi
}
