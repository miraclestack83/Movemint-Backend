import React from 'react';

function Testimonials() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <img src="./testimonials section.png" alt="Testimonials" 
      style={{
        width: '85%',
        height: "auto",
        maxWidth: 'none', // or 'initial'
      }}/>
    </div>
    
    
  );
}

export default Testimonials;