import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AmbalazaService from '../../services/ambalaza/AmbalazaService'
import { Form, Row, Col, Button } from 'react-bootstrap'
import { RouteNames, BROJ_BOCA, FORMATI_BOCE, MATERIJALI, ZAVRSNE_OBRADE, VINARIJE, izracunajCijenu } from '../../constants'

export default function AmbalazaPromjena() {

    const navigate = useNavigate()
    const params = useParams()
    const [zapis, setZapis] = useState({})
    const [dostupno, setDostupno] = useState(false)

    useEffect(() => {
        ucitaj()
    }, [])

    async function ucitaj() {
        await AmbalazaService.getBySifra(params.sifra).then((odg) => {
            setZapis(odg.data)
            setDostupno(odg.data.dostupno)
        })
    }

    const cijenaIzracun = izracunajCijenu(
        parseInt(zapis.brojBoca),
        zapis.materijal,
        zapis.zavrsnaObrada,
        zapis.formatBoce,
        parseInt(zapis.kolicina)
    )

    async function promjeni(noviZapis) {
        await AmbalazaService.promjeni(params.sifra, noviZapis).then(() => {
            navigate(RouteNames.AMBALAZA)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const podaci = new FormData(e.target)
        promjeni({
            naziv: podaci.get('naziv'),
            brojBoca: parseInt(podaci.get('brojBoca')),
            formatBoce: podaci.get('formatBoce'),
            materijal: podaci.get('materijal'),
            zavrsnaObrada: podaci.get('zavrsnaObrada'),
            nazivVinarije: podaci.get('nazivVinarije'),
            kolicina: parseInt(podaci.get('kolicina')),
            cijena: parseFloat(cijenaIzracun),
            dostupno: dostupno
        })
    }

    return (
        <>
            <h3 className="my-3">Promjena podataka ambalaže</h3>
            <Form onSubmit={odradiSubmit}>
                <Row>
                    <Col md={8}>
                        <Form.Group controlId="naziv" className="mb-3">
                            <Form.Label>Naziv modela</Form.Label>
                            <Form.Control type="text" name="naziv" required
                                defaultValue={zapis.naziv} />
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="nazivVinarije" className="mb-3">
                            <Form.Label>Vinarija</Form.Label>
                            <Form.Select name="nazivVinarije" required
                                value={zapis.nazivVinarije || ''}
                                onChange={e => setZapis({ ...zapis, nazivVinarije: e.target.value })}>
                                <option value="">-- Odaberi vinariju --</option>
                                {VINARIJE.map(v => <option key={v} value={v}>{v}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col md={3}>
                        <Form.Group controlId="brojBoca" className="mb-3">
                            <Form.Label>Broj boca</Form.Label>
                            <Form.Select name="brojBoca" required
                                value={zapis.brojBoca || ''}
                                onChange={e => setZapis({ ...zapis, brojBoca: parseInt(e.target.value) })}>
                                <option value="">--</option>
                                {BROJ_BOCA.map(b => <option key={b} value={b}>{b}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={5}>
                        <Form.Group controlId="formatBoce" className="mb-3">
                            <Form.Label>Format boce</Form.Label>
                            <Form.Select name="formatBoce" required
                                value={zapis.formatBoce || ''}
                                onChange={e => setZapis({ ...zapis, formatBoce: e.target.value })}>
                                <option value="">-- Odaberi format --</option>
                                {FORMATI_BOCE.map(f => <option key={f} value={f}>{f}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="kolicina" className="mb-3">
                            <Form.Label>Količina (kom)</Form.Label>
                            <Form.Control type="number" name="kolicina" min="1" required
                                value={zapis.kolicina || ''}
                                onChange={e => setZapis({ ...zapis, kolicina: parseInt(e.target.value) })} />
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col md={6}>
                        <Form.Group controlId="materijal" className="mb-3">
                            <Form.Label>Materijal</Form.Label>
                            <Form.Select name="materijal" required
                                value={zapis.materijal || ''}
                                onChange={e => setZapis({ ...zapis, materijal: e.target.value })}>
                                <option value="">-- Odaberi materijal --</option>
                                {MATERIJALI.map(m => <option key={m} value={m}>{m}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="zavrsnaObrada" className="mb-3">
                            <Form.Label>Završna obrada</Form.Label>
                            <Form.Select name="zavrsnaObrada" required
                                value={zapis.zavrsnaObrada || ''}
                                onChange={e => setZapis({ ...zapis, zavrsnaObrada: e.target.value })}>
                                <option value="">-- Odaberi obradu --</option>
                                {ZAVRSNE_OBRADE.map(o => <option key={o} value={o}>{o}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                {cijenaIzracun > 0 && (
                    <div style={{
                        backgroundColor: '#fffbeb', border: '1px solid #fcd34d',
                        borderRadius: '8px', padding: '12px 16px', marginBottom: '16px'
                    }}>
                        <span style={{ color: '#92400e', fontSize: '0.9rem' }}>Okvirna cijena narudžbe: </span>
                        <strong style={{ color: '#b45309', fontSize: '1.1rem' }}>
                            {parseFloat(cijenaIzracun).toLocaleString('hr-HR', { minimumFractionDigits: 2 })} €
                        </strong>
                    </div>
                )}

                <Form.Group controlId="dostupno" className="mb-4">
                    <Form.Check label="Dostupno" name="dostupno"
                        checked={dostupno}
                        onChange={e => setDostupno(e.target.checked)} />
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.AMBALAZA} className="btn btn-danger">Odustani</Link>
                    </Col>
                    <Col className="text-end">
                        <Button type="submit"
                            style={{ backgroundColor: '#c9a84c', borderColor: '#c9a84c', color: '#1a1a1a', fontWeight: 600 }}>
                            Spremi promjene
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
