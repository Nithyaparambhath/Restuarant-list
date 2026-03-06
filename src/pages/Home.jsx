import React from 'react'
import { Col, Row } from 'react-bootstrap'
import RestCard from '../components/RestCard'
function Home() {
  return (
    <>
        <Row className='mt-5'>
            <Col className='px-5 py-3' sm={12} md={6} lg={4} xl={3}>
                <RestCard/>
            </Col>
        </Row>
    
    </>
  )
}

export default Home