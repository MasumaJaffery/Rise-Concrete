import { IonIcon } from '@ionic/react';
import { call, mail, location, paperPlane } from 'ionicons/icons';
import Logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#151414] relative">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-8 mx-auto">
          <div className="pt-6 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Company Info */}
              <div className="lg:col-span-1">
                <div className="mb-6">
                  <a href="/" className="inline-block">
                    {/* Fixed max-w-26 */}
                    <img
                      src={Logo}
                      className="w-20 h-auto transition-opacity hover:opacity-90"
                      alt="Company Logo"
                    />
                  </a>
                </div>
                <div className="text-[#a0a0a0] text-sm leading-relaxed mb-6">
                  <p className="mb-4">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>
                <div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <IonIcon icon={call} className="text-yellow-500 text-lg" />
                      <p className="text-[#a0a0a0] text-sm">+1 (555) 123-4567</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <IonIcon icon={mail} className="text-yellow-500 text-lg" />
                      <p className="text-[#a0a0a0] text-sm">info@company.com</p>
                    </div>
                      <div className="flex items-center space-x-3">
                      <IonIcon icon={location} className="text-yellow-500 text-lg" />
                      <p className="text-[#a0a0a0] text-sm">NJ, USA</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="lg:col-span-1">
                <h3 className="text-white text-lg font-semibold mb-6 pb-2 relative inline-block">
                  Useful Links
                  <div className="absolute left-0 bottom-0 w-10 h-0.5 bg-yellow-500"></div>
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <ul className="space-y-2">
                    {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-[#a0a0a0] hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2">
                    {['About Us', 'Our Services', 'Expert Team', 'Contact Us', 'Latest News'].map(
                      (item) => (
                        <li key={item}>
                          <a
                            href="#"
                            className="text-[#a0a0a0] hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                          >
                            {item}
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Newsletter */}
              <div className="lg:col-span-1">
                <h3 className="text-white text-lg font-semibold mb-6 pb-2 relative inline-block">
                  Newsletter
                  <div className="absolute left-0 bottom-0 w-10 h-0.5 bg-yellow-500"></div>
                </h3>
                <div className="text-[#a0a0a0] text-sm leading-relaxed mb-4">
                  <p>Subscribe to our newsletter for the latest updates and offers.</p>
                </div>
                <form
                  className="space-y-3 mb-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    // TODO: handle subscribe
                  }}
                >
                  <div className="flex">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 bg-[#2E2E2E] border border-[#404040] text-white rounded-lg focus:outline-none focus:border-yellow-500 transition-colors duration-200"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-yellow-500 hover:bg-yellow-400 text-white px-2 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 min-w-[50px] flex items-center justify-center gap-2"
                    >
                      <IonIcon icon={paperPlane} className="text-white text-lg" />
                    </button>
                  </div>
                  <p className="text-xs text-[#878787]">
                    We respect your privacy. Unsubscribe at any time.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-[#202020] py-6">
        <div className="container mx-auto px-4">
          <div className="text-[#a0a0a0] text-sm text-center">
            <p>© 2025 Company Name. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;