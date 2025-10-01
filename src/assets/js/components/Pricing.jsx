import React from "react";

const Pricing = () => {
    return (
    <section className="pricing section" id="pricing">
        <div className="container">
        <h2 className="section__title" data-key="pricingTitle">Planes y Precios</h2>
        <div className="pricing-grid">
            
          {/* Starter */}
            <div className="pricing-card">
            <h3 data-key="starterTitle">Starter – Impulso con IA</h3>
            <p className="price">300€ / $300</p>
            <ul>
                <li data-key="starter1">8 publicaciones optimizadas con IA al mes</li>
                <li data-key="starter2">Calendario de contenido mensual</li>
                <li data-key="starter3">Configuración WhatsApp Business + respuestas auto</li>
                <li data-key="starter4">Reporte básico de métricas</li>
            </ul>
            <a href="#contact" className="btn" data-key="btnContact">Contáctame</a>
            </div>

          {/* Growth */}
            <div className="pricing-card">
            <h3 data-key="growthTitle">Growth – Automatización Inteligente</h3>
            <p className="price">800€ / $800</p>
            <ul>
                <li data-key="growth1">12–15 publicaciones al mes + copies IA</li>
                <li data-key="growth2">Secuencia de email marketing automatizada</li>
                <li data-key="growth3">Embudo simple: lead magnet + WhatsApp</li>
                <li data-key="growth4">Chatbot básico para atención al cliente</li>
                <li data-key="growth5">Reporte mensual con insights IA</li>
            </ul>
            <a href="#contact" className="btn" data-key="btnContact">Contáctame</a>
            </div>

          {/* Premium */}
            <div className="pricing-card premium">
            <h3 data-key="premiumTitle">Premium – Escalamiento con IA</h3>
            <p className="price">1500€ / $1500</p>
            <ul>
                <li data-key="premium1">20–25 publicaciones + reels IA</li>
                <li data-key="premium2">Embudo completo: landing + emails + WhatsApp</li>
                <li data-key="premium3">Chatbot avanzado con reservas</li>
                <li data-key="premium4">Gestión de campañas Ads con IA</li>
                <li data-key="premium5">Consultoría estratégica mensual 1:1</li>
            </ul>
            <a href="#contact" className="btn" data-key="btnContact">Contáctame</a>
            </div>

        </div>
        </div>
    </section>
    );
};

export default Pricing;
