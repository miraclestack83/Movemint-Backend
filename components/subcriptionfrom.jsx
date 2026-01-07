const SubscriptionForm = () => {
  const images = [
    { src: "/axon.png", alt: "Axon" },
    { src: "/jetstar.png", alt: "Jetstar" },
    { src: "/expedia.png", alt: "Expedia" },
    { src: "/qantas.png", alt: "Qantas" },
    { src: "/alitalia.png", alt: "Alitalia" },
  ];

  return (
    <div className="container mx-auto px-4 h-screen">
      <div className="flex justify-center mb-8">
        <div className="flex justify-center space-x-8">
          <img src="/axon.png" alt="Axon" 
          style={{
            width: 'auto',
            height: 'auto',
            maxWidth: 'none', // or 'initial'
          }}/>
          <img src="/layer 1.png" alt="Jetstar" 
          style={{
            width: 'auto',
            height: 'auto',
            maxWidth: 'none', // or 'initial'
          }} />
      


          <img src="/expedia.png" alt="Expedia "
          style={{
            width: 'auto',
            height: 'auto',
            borderRadius: '10px' // or 'initial'
          }}  />
          
          <img src="/qantas.png" alt="Qantas" 
          style={{
            width: 'auto',
            height: '27',
            maxWidth: 'none', // or 'initial'
          }}/>
          <img src="/alitalia.png" alt="Alitalia"  
          style={{
            width: 'auto',
            height: "auto",
            maxWidth: 'none', // or 'initial'
          }}/>
        </div>
      </div>
      <div className="wrapper h-screen relative">
  <img src="/send.png" alt="sends" className="absolute top-0 right-0" />
  
      <div className="background  h-screen "  
      style={{ 
        backgroundImage: 'url("Mask Group.png"),url("style.png") ',
        backgroundRepeat: 'no-repeat, no-repeat, no-repeat',
        backgroundPosition: 'bottom left , top right, top',
        backgroundSize: '600px, 300px, 93px' 
        }}
        >
  <div className="bg-transparent text-white p-8 rounded-md">
 

    <div className="flex justify-center mb-8">
      <div
        style={{ maxWidth: '60%' }}
        className="text-lg text-center font-poppins font-semibold"
      >
        Subscribe to get information, latest news and other interesting offers about Movemint.
      </div>
    </div>
    
    <form className="flex">
      <input
        type="email"
        placeholder="Your email"
        style={{ marginRight: '13px' }}
        className="p-2 rounded-md flex-grow"
      />
      <button className="bg-blue-500 p-2 rounded-md">Subscribe</button>
    </form>
  </div>
</div>
</div>
</div>
  );
};

export default SubscriptionForm;