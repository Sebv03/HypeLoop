import React, { useEffect, useState } from 'react';
import Button from './Button';

const Hero = () => {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => setOffset(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Dynamic Background Elements */}
            <div
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-pink/20 rounded-full blur-[100px] animate-pulse"
                style={{ transform: `translate(${offset * 0.1}px, ${offset * 0.2}px)` }}
            />
            <div
                className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[120px]"
                style={{ transform: `translate(${-offset * 0.1}px, ${-offset * 0.1}px)` }}
            />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h1 className="mb-8 animate-fade-in relative group">
                    <span className="block text-4xl md:text-7xl font-black text-white tracking-tighter mb-2">Impulsa Tus Ventas</span>
                    <span className="block text-5xl md:text-8xl font-black text-gradient tracking-tighter drop-shadow-2xl filter hover:brightness-125 transition-all duration-300">
                        Optimiza Tu Gestión
                    </span>
                    {/* Glow effect behind the text */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-24 bg-accent-pink/30 blur-[80px] -z-10 rounded-full mix-blend-screen" />
                </h1>

                <h2 className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    La sinergia de <span className="text-white font-medium">Marketing Viral</span>, <span className="text-white font-medium">Branding</span> y <span className="text-white font-medium">Automatización</span> que tu PYME necesita.
                </h2>

                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <Button variant="primary" onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
                        Acelera Tu Negocio
                    </Button>
                    <Button variant="secondary" onClick={() => document.getElementById('servicios').scrollIntoView({ behavior: 'smooth' })}>
                        Ver Servicios
                    </Button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
                <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white to-transparent" />
            </div>
        </section>
    );
};

export default Hero;
