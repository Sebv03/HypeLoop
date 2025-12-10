import React from 'react';
import Button from './Button';
import logo from '../assets/logo.png';

const Header = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-glass">
            <div className="container mx-auto px-6 py-2 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                    {/* Using the imported logo */}
                    <img src={logo} alt="HypeLoop" className="h-24 w-auto object-contain" />
                </div>

                {/* Navigation - Desktop */}
                <nav className="hidden md:flex items-center gap-8">
                    {['Home', 'Servicios', 'Packs', 'Portafolio'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-widest"
                        >
                            {item}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <div className="hidden md:block">
                    <Button variant="primary">
                        Acelera Tu Negocio
                    </Button>
                </div>

                {/* Mobile Menu Button (Placeholder) */}
                <button className="md:hidden text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </header>
    );
};

export default Header;
