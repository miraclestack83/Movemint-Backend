import React from 'react';
import { FaApple, FaGoogle } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc'
import Navbar from './Navbar';
const LoginPage = () => {
  return (
    <>
    <Navbar />
    <div className="flex items-center justify-center min-h-screen bg-cover bg-center" style={{ backgroundImage: 'url(/path-to-your-mountain-image.jpg)' }}>
      <div className="bg-transparent p-8 rounded-lg text-white w-full max-w-md">
      <div className="flex justify-center">
                  <img src="image 33.png" alt="Movemint" />
                </div>
        <p className="text-center mb-4">Please sign-in as a service provider</p>
        <input type="email" placeholder="supportiginternational.com" className="w-full p-2 mb-4 bg-white rounded-full text-black border border-white focus:outline-none" />
<input type="password" placeholder="********" className="w-full p-2 mb-6 bg-white rounded-full border border-white focus:outline-none text-black" />

        <button className="w-full py-2 mb-4  rounded-full"
        style={{ background: 'linear-gradient(103.25deg, #0D70BC 28.93%, #88E2E8 98.76%)' }}>
            Sign in with email</button>
            <p className="text-center mb-4">
  Or if you don't have an account,
  <a href="#" className='underline text-white'> click here to create one</a>
</p>
        <p className="text-center mb-4">- Or sign in using -</p>
        <div className="flex  flex-col items-center space-y-4">
      <button className="flex  items-center justify-center w-[384px] h-16 bg-black text-white font-bold rounded-lg">
        <FaApple className="mr-2" />
        Continue with Apple
      </button>
      <button className="flex items-center justify-center w-[384px] h-16 bg-white text-black font-bold rounded-lg border border-gray-300">
        <FcGoogle className="mr-2" />
        Continue with Google
      </button>
    </div>
    <p className="text-center mb-4"
    style={{ fontSize: '24px' ,
      fontWeight: '700'
    }}>For Consumers:</p>
    <p 
     style={{ fontSize: '16px' ,
      fontWeight: '400'
    }}
    className="text-center font-light mb-4">Please download the app to continue:</p>
    <div className="flex justify-center space-x-4">
            <a href="#" ><img src="playstore.png" alt="Google Play" className="h-8" /></a>
            <a href="#" ><img src="appstore.png" alt="Apple Store" className="h-8" /></a>
          </div>
      </div>
    </div>
    </>
  );
};

export default LoginPage;
