import React from 'react'
import { Container, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div><Navbar className="bgdark">
    <Container>
      <Navbar.Brand>
        <Link to='/' style={{textDecoration:'none',color:'#ffffff',fontWeight:'500',fontSize:'30px'}}><i class="fa-solid fa-mug-hot"></i> De Cafes</Link>
      </Navbar.Brand>
    </Container>
  </Navbar>

 
 
  </div>
  )
}

export default Header