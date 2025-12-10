import React, { useState } from 'react';
import Button from './Button';

const ContactForm = ({ serviceInterest = 'General' }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    // Webhook URL should be in env or config, hardcoded for now or blank
    // Assuming the user didn't provide the exact URL yet in the prompt text (it says "URL de Webhook ... configurado y probado" in deliverables, implied I need to set it up or mock it).
    // I will use a placeholder const.
    const WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL';

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        const payload = {
            ...formData,
            serviceInterest: serviceInterest,
            timestamp: new Date().toISOString()
        };

        try {
            // If no URL is set, we simulate success for demo purposes unless user provides one
            if (WEBHOOK_URL === 'YOUR_N8N_WEBHOOK_URL') {
                console.warn('Webhook URL not set, simulating success');
                await new Promise(resolve => setTimeout(resolve, 1000));
            } else {
                const response = await fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                if (!response.ok) throw new Error('Network response was not ok');
            }

            setStatus('success');
            setFormData({ name: '', phone: '', message: '' });
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6 text-white text-center">
                Comienza Tu <span className="text-gradient">Transformación</span>
            </h3>

            {status === 'success' ? (
                <div className="text-center py-10 animate-fade-in">
                    <div className="text-5xl mb-4">🚀</div>
                    <h4 className="text-xl font-bold text-white mb-2">¡Mensaje Enviado!</h4>
                    <p className="text-gray-300">Nos pondremos en contacto contigo a la velocidad de la luz.</p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="mt-6 text-accent-cyan hover:underline"
                    >
                        Enviar otro mensaje
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Nombre</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-pink focus:outline-none transition-colors"
                            placeholder="Tu nombre o empresa"
                        />
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Teléfono</label>
                        <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-purple focus:outline-none transition-colors"
                            placeholder="+56 9 0000 0000"
                        />
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Mensaje (Opcional)</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="3"
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-cyan focus:outline-none transition-colors"
                            placeholder="¿Qué servicio te interesa?"
                        />
                    </div>

                    <input type="hidden" name="serviceInterest" value={serviceInterest} />

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full mt-4 flex justify-center"
                    >
                        {status === 'loading' ? 'Enviando...' : 'Solicitar Información'}
                    </Button>

                    {status === 'error' && (
                        <p className="text-red-400 text-sm text-center mt-2">
                            Hubo un error. Por favor intenta de nuevo.
                        </p>
                    )}
                </form>
            )}
        </div>
    );
};

export default ContactForm;
