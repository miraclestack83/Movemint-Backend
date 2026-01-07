import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="text-gray-600 body-font">
      
      <div className="mx-auto flex flex-wrap p-3 flex-row items-center justify-between border-b-2">
        <Link href={"/"} className="mr-5 text-l font-medium text-gray-900">
          <img src="/image 33.png" alt="Logo" />
        </Link>
        <Link
          className="mr-5 text-l font-medium text-gray-600 hover:text-black"
          href={"/about-us"}
        >Home
        </Link>
        <Link
          className="mr-5 text-l font-medium text-gray-600 hover:text-black"
          href={"/about-us"}
        >
          About us
        </Link>

        <Link
          className="mr-5 text-l font-medium text-gray-600 hover:text-black"
          href={"/contact-us"}
        >
          Contact us
        </Link>

        <button className="px-4 py-2 border border-white text-white rounded">sign up
        </button>

        <button className="px-4 py-2 bg-blue-300 text-white rounded">Login
        </button>
      </div>
    </header>
  );
};

export default Navbar;