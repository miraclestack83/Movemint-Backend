'use client'
import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './footer';

const MyForm = () => {
    const [showForm, setShowForm] = useState(false);

    const handleButtonClick = () => {
      setShowForm(!showForm);
    };
  return (
    <>
    <Navbar />
    <div className='flex justify-center'>
    <div className="w-[80%] bg-gray-900 text-white p-8">
    <header className="text-left my-8">
        <h1 className="text-4xl font-bold">Let's Get Started</h1>
        <p className="text-lg mt-2">Our support team will use these details to contact you.</p>
      </header>
      <form className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold">Basic Information:</h2>
          <label className="block mt-2">First Name</label>
          <input type="text" placeholder="Enter your name" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <label className="block mt-2">Last Name</label>
          <input type="text" placeholder="Enter your email" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <label className="block mt-2">Email</label>
          <input type="text" placeholder="Enter your email" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <label className="block mt-2">phone number</label>
          <input type="text" placeholder="Enter your email" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
        </section>
        <section>
          <h2 className="text-xl font-semibold">Company Details:</h2>
          <label className="block mt-2">Company Name</label>
          <input type="text" placeholder="Enter your company name" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <label className="block mt-2">Company Address</label>
          <input type="text" placeholder="Enter your company address" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <button type='button'
        onClick={handleButtonClick}
        className="bg-blue-600 hover:bg-blue-700 w-full mt-4 text-white font-bold py-2 px-4 rounded"
      >
        
        {showForm ? 'Hide Form' : 'Add Form'}
      </button>
      {showForm && (
        <form className="mt-8 space-y-4 bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">New Form</h2>
        </form>
      )}
    
        </section>
        <section>
          <h2 className="text-xl font-semibold">Business Information:</h2>
          <label className="block mt-2">Business License Number</label>
          <input type="text" placeholder="Enter your business type" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <label className="block mt-2">Tax Identification Number (EIN) </label>
          <textarea placeholder="Describe your business" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded"></textarea>
          <label className="block mt-2">Years in Business</label>
          <input className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" type="number" min="0" max="100" step="1" placeholder="Enter a number between 0 and 100" />
          <label className="block mt-2">Number of Employees</label>
          <input className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" type="number" min="0" max="100" step="1" placeholder="Enter a number between 0 and 100" />

        </section>
        <section>
          <h2 className="text-xl font-semibold">Legal Information:</h2>
          
    <div className=" bg-gray-900 text-white p-8">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h2>
        <p className="text-gray-400 mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod augue non nulla. Praesent vestibulum tincidunt tellus, nec luctus sapien at magna interdum, vel convallis lacus commodo. Curabitur et metus a id libero. Morbi nec ex non quam laoreet aliquet. Duis gravida magna.
        </p>
        <div className="flex justify-end">
          <div className="bg-blue-600 text-white font-bold py-2 px-4 rounded-full">
            100%
          </div>
        </div>
      </div>

      <div className=" bg-gray-900 text-white p-8">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h2>
        <p className="text-gray-400 mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod augue non nulla. Praesent vestibulum tincidunt tellus, nec luctus sapien at magna interdum, vel convallis lacus commodo. Curabitur et metus a id libero. Morbi nec ex non quam laoreet aliquet. Duis gravida magna.
        </p>
        <div className="flex justify-end">
          <div className="bg-blue-600 text-white font-bold py-2 px-4 rounded-full">
            100%
          </div>
        </div>
      </div>
      </div>
    </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Verification and Security:</h2>
          <label className="block mt-2">Verification Code</label>
          <input type="text" placeholder="Enter your verification code" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
          <label className="block mt-2">Password</label>
          <input type="password" placeholder="Enter your password" className="w-full p-2 mt-1 bg-gray-800 border border-gray-700 rounded" />
        </section>
        <section>
          <h2 className="text-xl font-semibold">Submission:</h2>
          <div className="flex items-center mt-2">
            <input type="checkbox" className="mr-2" />
            <label>I agree to the terms and conditions</label>
          </div>
          <div className="flex items-center mt-2">
            <input type="checkbox" className="mr-2" />
            <label>I agree to the terms and conditions</label>
          </div>
        </section>
        <button type="submit" className="w-full py-2 mt-4 bg-blue-600 hover:bg-blue-700 rounded">Sign Up</button>
      </form>
    </div>
     </div>
     <Footer/>
     </>
  );
};

export default MyForm;
