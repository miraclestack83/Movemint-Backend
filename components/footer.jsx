import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <a href="#" className="flex items-center">
            <img src="image 33.png" alt="Movemint Logo" className="h-8" />
            
          </a>
          <p className="text-sm mt-2">Making the world a smaller place. One move at a time.</p>
        </div>

        <div className="flex space-x-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-500">About</a></li>
              <li><a href="#" className="hover:text-gray-500">Careers</a></li>
              <li><a href="#" className="hover:text-gray-500">Mobile</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-500">Help/FAQ</a></li>
              <li><a href="#" className="hover:text-gray-500">Press</a></li>
              <li><a href="#" className="hover:text-gray-500">Affilates</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">More</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-500">Terms</a></li>
              <li><a href="#" className="hover:text-gray-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gray-500">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-500"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="hover:text-gray-500"><i className="fab fa-instagram"></i></a>
          <a href="#" className="hover:text-gray-500"><i className="fab fa-twitter"></i></a>
        </div>

        <div className="mt-4 md:mt-0">
          <h2 className="text-2xl font-bold mb-4">Download our app</h2>
          <div className="flex space-x-4">
            <a href="#" ><img src="playstore.png" alt="Google Play" className="h-8" /></a>
            <a href="#" ><img src="appstore.png" alt="Apple Store" className="h-8" /></a>
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm">&copy; {new Date().getFullYear()} Movemint App Inc. All rights reserved.</p>
      </div>

      <script src="https://kit.fontawesome.com/your-fontawesome-kit-id.js" crossorigin="anonymous"></script>
    </footer>
  );
}

export default Footer;