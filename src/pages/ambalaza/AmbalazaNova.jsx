import { useState } from 'react'
import { Form, Row, Col, Button } from 'react-bootstrap'
import { RouteNames, BROJ_BOCA, FORMATI_BOCE, MATERIJALI, ZAVRSNE_OBRADE, VINARIJE, izracunajCijenu } from '../../constants'
import { Link, useNavigate } from 'react-router-dom'
import AmbalazaService from '../../services/ambalaza/AmbalazaService'

export default function AmbalazaNova() {

    const navigate = useNavigate()
    const [brojBoca, setBrojBoca] = useState('')
    const [formatBoce, setFormatBoce] = useState('')
    const [materijal, setMaterijal] = useState('')
    const [zavrsnaObrada, setZavrsnaObrada] = useState('')
    const [kolicina, setKolicina] = useState('')

    const cijenaIzracun = izracunajCijenu(parseInt(brojBoca), materijal, zavrsnaObrada, formatBoce, parseInt(kolicina))

    async function dodaj(zapis) {
        await AmbalazaService.dodaj(zapis).then(() => {
            navigate(RouteNames.AMBALAZA)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            naziv: podaci.get('naziv'),
            brojBoca: parseInt(podaci.get('brojBoca')),
            formatBoce: podaci.get('formatBoce'),
            materijal: podaci.get('materijal'),
            zavrsnaObrada: podaci.get('zavrsnaObrada'),
            nazivVinarije: podaci.get('nazivVinarije'),
            kolicina: parseInt(podaci.get('kolicina')),
            cijena: parseFloat(cijenaIzracun),
            dostupno: podaci.get('dostupno') === 'on'
        })
    }

    return (
        <>
            <h3 className="my-3">Unos novog modela ambalaže</h3>
            <Form onSubmit={odradiSubmit}>
                <Row>
                    <Col md={8}>
                        <Form.Group controlId="naziv" className="mb-3">
                            <Form.Label>Naziv modela</Form.Label>
                            <Form.Control type="text" name="naziv" required />
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="nazivVinarije" className="mb-3">
                            <Form.Label>Vinarija</Form.Label>
                            <Form.Select name="nazivVinarije" required>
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
                            <Form.Select name="brojBoca" required value={brojBoca}
                                onChange={e => setBrojBoca(e.target.value)}>
                                <option value="">--</option>
                                {BROJ_BOCA.map(b => <option key={b} value={b}>{b}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={5}>
                        <Form.Group controlId="formatBoce" className="mb-3">
                            <Form.Label>Format boce</Form.Label>
                            <Form.Select name="formatBoce" required value={formatBoce}
                                onChange={e => setFormatBoce(e.target.value)}>
                                <option value="">-- Odaberi format --</option>
                                {FORMATI_BOCE.map(f => <option key={f} value={f}>{f}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="kolicina" className="mb-3">
                            <Form.Label>Količina (kom)</Form.Label>
                            <Form.Control type="number" name="kolicina" min="1" required
                                value={kolicina} onChange={e => setKolicina(e.target.value)} />
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col md={6}>
                        <Form.Group controlId="materijal" className="mb-3">
                            <Form.Label>Materijal</Form.Label>
                            <Form.Select name="materijal" required value={materijal}
                                onChange={e => setMaterijal(e.target.value)}>
                                <option value="">-- Odaberi materijal --</option>
                                {MATERIJALI.map(m => <option key={m} value={m}>{m}</option>)}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="zavrsnaObrada" className="mb-3">
                            <Form.Label>Završna obrada</Form.Label>
                            <Form.Select name="zavrsnaObrada" required value={zavrsnaObrada}
                                onChange={e => setZavrsnaObrada(e.target.value)}>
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
                    <Form.Check label="Dostupno" name="dostupno" />
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.AMBALAZA} className="btn btn-danger">Odustani</Link>
                    </Col>
                    <Col className="text-end">
                        <Button type="submit"
                            style={{ backgroundColor: '#c9a84c', borderColor: '#c9a84c', color: '#1a1a1a', fontWeight: 600 }}>
                            Dodaj model
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
