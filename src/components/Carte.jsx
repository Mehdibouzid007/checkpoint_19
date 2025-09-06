import React from 'react';
import Card from 'react-bootstrap/Card';


const Carte = (props) => {
  return (
    <Card style={{ width: '18rem', margin: 'auto', marginTop: '20px' }}>
      <Card.Img variant="top" src={props.imgSRC} alt={props.title} />
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text>
          {props.description && <div>{props.description}</div>}
          {props.number && <div>Numéro : {props.number}</div>}
          {props.position && <div>Poste : {props.position}</div>}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Carte;
