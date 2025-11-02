import { useState } from 'react';
import { IonIcon } from '@ionic/react';
import { menu, close } from 'ionicons/icons';
import logo from '../assets/Rise logo.jpg';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="flex justify-between items-center w-[92%] mx-auto">
        <div>
          <img
  className="w-23 cursor-pointer"
  src={logo}
  alt="logo"
/>
        </div>
        <div
          className={`nav-links duration-500 md:static absolute bg-white md:min-h-fit min-h-[60vh] left-0 ${menuOpen ? 'top-[9%] shadow-md' : 'top-[-100%]'} md:w-auto w-full flex items-center px-5`}
        >
          <ul className="flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-8">
            <li><a className="hover:text-gray-500" href="#">Home</a></li>
            <li><a className="hover:text-gray-500" href="#">About</a></li>
            <li><a className="hover:text-gray-500" href="#">Resource</a></li>
            <li><a className="hover:text-gray-500" href="#">Pricing</a></li>
          </ul>
        </div>
        <div className="flex items-center gap-6">
          <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-yellow-500">Contact Us</button>
          <IonIcon
            icon={menuOpen ? close : menu}
            className="text-3xl cursor-pointer md:hidden"
            onClick={handleToggleMenu}
          />
        </div>
      </nav>
    </header>
  );
};

export default Header;
