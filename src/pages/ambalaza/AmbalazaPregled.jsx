import { useEffect, useState } from 'react'
import AmbalazaService from '../../services/ambalaza/AmbalazaService'
import { Link, useNavigate } from 'react-router-dom'
import { RouteNames } from '../../constants'
import { FaCheckCircle, FaTimesCircle, FaEdit, FaTrashAlt, FaPlus } from 'react-icons/fa'
import { Table } from 'react-bootstrap'

function MaterijalBadge({ materijal }) {
    const stilovi = {
        'Kraft karton':  { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
        'Bijeli karton': { bg: '#f8fafc', color: '#475569', border: '#cbd5e1' },
        'Crni karton':   { bg: '#1e293b', color: '#e2e8f0', border: '#475569' },
    }
    const s = stilovi[materijal] || stilovi['Bijeli karton']
    return (
        <span style={{
            display: 'inline-block', padding: '2px 9px', borderRadius: '10px',
            fontSize: '0.78rem', fontWeight: 600,
            backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}`
        }}>
            {materijal}
        </span>
    )
}

function ObradaBadge({ obrada }) {
    const stilovi = {
        'Mat':        { bg: '#f1f5f9', color: '#64748b', border: '#cbd5e1' },
        'Sjaj':       { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
        'Zlatotisak': { bg: '#fffbeb', color: '#b45309', border: '#fcd34d' },
    }
    const s = stilovi[obrada] || stilovi['Mat']
    return (
        <span style={{
            display: 'inline-block', padding: '2px 9px', borderRadius: '10px',
            fontSize: '0.78rem', fontWeight: 600,
            backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}`
        }}>
            {obrada}
        </span>
    )
}

export default function AmbalazaPregled() {

    const navigate = useNavigate()
    const [zapisi, setZapisi] = useState([])

    useEffect(() => {
        ucitaj()
    }, [])

    async function ucitaj() {
        await AmbalazaService.get().then(odg => setZapisi(odg.data))
    }

    async function obrisi(sifra) {
        if (!confirm('Sigurno obrisati zapis?')) return
        await AmbalazaService.obrisi(sifra)
        ucitaj()
    }

    return (
        <>
            <Link to={RouteNames.AMBALAZA_NOVA}
                className="btn w-100 my-3"
                style={{ backgroundColor: '#c9a84c', color: '#1a1a1a', fontWeight: 700 }}>
                <FaPlus size={13} style={{ marginRight: 6 }} />
                Dodaj novi model ambalaže
            </Link>

            <div style={{ overflowX: 'auto' }}>
                <Table striped bordered hover responsive>
                    <thead style={{ backgroundColor: '#1a1a1a', color: '#c9a84c' }}>
                        <tr>
                            <th>Naziv</th>
                            <th style={{ textAlign: 'center' }}>Boce</th>
                            <th>Format boce</th>
                            <th>Materijal</th>
                            <th>Obrada</th>
                            <th>Vinarija</th>
                            <th style={{ textAlign: 'right' }}>Količina</th>
                            <th style={{ textAlign: 'right' }}>Cijena (€)</th>
                            <th style={{ textAlign: 'center' }}>Dostupno</th>
                            <th>Akcija</th>
                        </tr>
                    </thead>
                    <tbody>
                        {zapisi && zapisi.map((z) => (
                            <tr key={z.sifra}>
                                <td><strong>{z.naziv}</strong></td>
                                <td style={{ textAlign: 'center' }}>
                                    <span style={{
                                        display: 'inline-block', width: 28, height: 28,
                                        borderRadius: '50%', backgroundColor: '#c9a84c',
                                        color: '#1a1a1a', fontWeight: 700, fontSize: '0.85rem',
                                        lineHeight: '28px', textAlign: 'center'
                                    }}>
                                        {z.brojBoca}
                                    </span>
                                </td>
                                <td style={{ fontSize: '0.85rem' }}>{z.formatBoce}</td>
                                <td><MaterijalBadge materijal={z.materijal} /></td>
                                <td><ObradaBadge obrada={z.zavrsnaObrada} /></td>
                                <td style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>{z.nazivVinarije}</td>
                                <td style={{ textAlign: 'right' }}>{z.kolicina.toLocaleString('hr-HR')}</td>
                                <td style={{ textAlign: 'right', fontWeight: 600, color: '#c9a84c' }}>
                                    {z.cijena.toLocaleString('hr-HR', { minimumFractionDigits: 2 })}
                                </td>
                                <td style={{ textAlign: 'center' }}>
                                    {z.dostupno
                                        ? <FaCheckCircle size={20} color="#16a34a" />
                                        : <FaTimesCircle size={20} color="#dc2626" />
                                    }
                                </td>
                                <td style={{ whiteSpace: 'nowrap' }}>
                                    <button
                                        onClick={() => navigate(`/ambalaza/${z.sifra}`)}
                                        style={{ backgroundColor: '#c9a84c', color: '#1a1a1a', border: 'none', padding: '5px 10px', borderRadius: '5px', fontSize: '0.82rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 5 }}>
                                        <FaEdit size={12} /> Promjeni
                                    </button>
                                    <button
                                        onClick={() => obrisi(z.sifra)}
                                        style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '5px', fontSize: '0.82rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <FaTrashAlt size={12} /> Obriši
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </>
    )
}
