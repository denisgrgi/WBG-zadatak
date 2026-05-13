import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { IME_APLIKACIJE, RouteNames } from '../constants.js'
import { useNavigate } from 'react-router-dom'

export default function Izbornik() {

    const navigate = useNavigate()

    return (
        <Navbar expand="lg" style={{ backgroundColor: '#1a1a1a' }} variant="dark">
            <Container>
                <Navbar.Brand href="#" style={{ fontWeight: 700, color: '#c9a84c', letterSpacing: '0.05em' }}>
                    🍷 {IME_APLIKACIJE}
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link
                            onClick={() => navigate(RouteNames.HOME)}
                            style={{ color: '#d4b896' }}
                        >Početna</Nav.Link>
                        <NavDropdown
                            title="Ambalaža"
                            id="ambalaza-dropdown"
                            menuVariant="dark"
                        >
                            <NavDropdown.Item onClick={() => navigate(RouteNames.AMBALAZA)}>
                                Pregled ambalaže
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
