import React from 'react';

function Greeting({ name }) {
  const style = {
    backgroundColor: '#d1f7c4',  // Light green background
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    fontSize: '24px',
    color: '#333'
  };

  return <div style={style}>Hello, {name}!</div>;
}

export default Greeting;
