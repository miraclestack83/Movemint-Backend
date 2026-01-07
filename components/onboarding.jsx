'use client'
import React, { useState } from 'react';
import { Button } from '@material-ui/core';
import Link from 'next/link';



const MultiStepDisplay = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep(activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };
  

  const steps = [
    {
      content:
        <>
          <div className="flex pt-8 justify-center">
            <div className="relative  rounded-[20px]" style={{ background: 'linear-gradient(180deg, #0D70BC 0%, #02101B 77%, #000000 100%)' }}>
               <div className="relative w-[935px] h-auto overflow-hidden">
                <img src="employees.png" alt="Movemint" className="w-full h-full object-cover clip-path-downward-curve" 
                 style={{
                    borderRadius: '20px',
                  }} />
                <div className="absolute inset-0 bg-opacity-50 clip-path-downward-curve"></div>
              </div>
              <div className="text-center text-white bgtransparent py-5">
                <h1 className="font-quicksand text-2xl font-bold leading-tightest tracking-tightest text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-300">
                  Welcome To 
                </h1>
                <div className="flex justify-center">
                  <img src="image 33.png" alt="Movemint" />
                </div>
                <p className="mt-2">Connecting You with Movers in Need</p>
                <p className="text-center mt-2">Movemint helps you connect with individuals looking for reliable moving services. Easily bid on projects, manage 
                    <br/>your team, and grow your business with our comprehensive platform.</p>
              </div>
              <div className="flex justify-center  pb-8 space-x-4">
              <Link href="/signup">
            <button 
            className="bg-gray-400 p-4 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-500">
              Skip
            </button>
            </Link>
                <button 
                  className="bg-gradient-to-r p-4 from-blue-400 to-blue-700 text-white font-bold py-2 px-4 rounded-full shadow-md hover:from-blue-500 hover:to-blue-800"
                  onClick={handleNext}
                  disabled={activeStep === 2}>
                  Next
                </button>
              </div>
            </div>
          </div>
        </>
    },
    {
      content: 
      <>
      <div className="flex pt-8  justify-center">
        <div className="relative  rounded-[20px]" style={{ background: 'linear-gradient(180deg, #0D70BC 0%, #02101B 77%, #000000 100%)' }}>
          <div className="relative w-[935px] h-auto overflow-hidden">
            <img src="couple.png" alt="Movemint" className="w-full h-full object-cover clip-path-downward-curve" 
              style={{
                borderRadius: '20px',
              }} />
            <div className="absolute inset-0 bg-opacity-50 clip-path-downward-curve"></div>
          </div>
          <div className="text-center text-white bgtransparent py-5">
            <h1 className="font-quicksand text-2xl font-bold leading-tightest tracking-tightest text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-300">
            How Movemint Works
            </h1>
            <h2>Simple, Efficient, and Profitable</h2>
            <p className="mt-2">1. Set up your profile and office locations.<br/>
2. Receive and review project bids. <br/>
3. Submit competitive quotes and win projects.<br/> 
Movemint streamlines your workflow and helps you secure more jobs.</p>
           
          </div>
          <div className="flex justify-center  pb-8 space-x-4">
          <Link href="/signup">
            <button 
            className="bg-gray-400 p-4 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-500">
              Skip
            </button>
            </Link>
            <button 
              className="bg-gradient-to-r p-4 from-blue-400 to-blue-700 text-white font-bold py-2 px-4 rounded-full shadow-md hover:from-blue-500 hover:to-blue-800"
              onClick={handleNext}
              disabled={activeStep === 2}>
              Next
            </button>
          </div>
        </div>
      </div>
    </>
    },
    {
      content:
      <>
      <div className="flex pt-8 justify-center">
        <div className="relative  rounded-[20px]" style={{ background: 'linear-gradient(180deg, #0D70BC 0%, #02101B 77%, #000000 100%)' }}>
          <div className="relative w-[935px] h-auto overflow-hidden">
            <img src="smiles.png" alt="Movemint" className="w-full h-full object-cover clip-path-downward-curve" 
              style={{
                borderRadius: '20px',
              }} />
            <div className="absolute inset-0 bg-opacity-50 clip-path-downward-curve"></div>
          </div>
          <div className="text-center text-white bgtransparent py-5">
            <h1 className="font-quicksand text-2xl font-bold leading-tightest tracking-tightest text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-300">
            How Movemint Works
            </h1>
            <h2>, Ready to Grow Your Business?</h2>
            <p className="mt-2">Create your account now and start bidding on projects. Join the
            <br/> Movemint network and take advantage of our powerful tools
            <br/> designed to help you succeed.


            </p>
           
          </div>
          <div className="flex justify-center  pb-8 space-x-4">
          <Link href="/signup">
            <button 
            className="bg-gray-400 p-4 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-500">
              Skip
            </button>
            </Link>
            <button 
              className="bg-gradient-to-r p-4 from-blue-400 to-blue-700 text-white font-bold py-2 px-4 rounded-full shadow-md hover:from-blue-500 hover:to-blue-800"
              onClick={handleNext}
              disabled={activeStep === 2}>
              Next
            </button>
          </div>
        </div>
      </div>
    </>
    },
  ];

  return (
    <div >
      <div className="mb-4">
        {steps[activeStep].content}
        
      </div>
    </div>
  );
};

export default MultiStepDisplay;