import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import NavBar from './component/NavBar';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';

function App() {


  return (
    <>
      <div>
       <NavBar></NavBar> 
        <h1>Criação de ficha</h1>
       <Row>
        <Col>        
          <FloatingLabel controlId="floatingSelect" label="Works with selects">
            <Form.Select aria-label="Floating label select example">
              <option>Escolha a especialidade</option>
              <option value="1">Vacinação</option>
              <option value="2">Castração</option>
              <option value="3">Internação</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
        <Col>

        </Col>
        
       </Row>

      </div>
    </>
  )
}

export default App
