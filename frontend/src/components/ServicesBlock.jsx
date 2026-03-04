import React from 'react';
import './ServicesBlock.css';

const services = [
    {
        id: 1,
        title: 'Deliveries',
        description: 'Safe and healthy birthing care for every mother, ensuring a smooth and safe delivery.',
        width: 220,
        height: 160,
    },
    {
        id: 2,
        title: 'Maternity Support Program',
        description: 'Personalized support throughout your pregnancy and into early motherhood.',
        width: 220,
        height: 160,
    },
    {
        id: 3,
        title: 'Post Natal Services',
        description: 'Recovery and care services after delivery to support mothers and newborns.',
        width: 220,
        height: 160,
    },
    {
        id: 4,
        title: 'Neonatal Care & Infant Development',
        description: 'Specialized care for newborns and infants to ensure healthy development.',
        width: 220,
        height: 160,
    },
];

const ServiceCard = ({ service }) => {
    return (
        <div className="service-card">
            <div
                className="service-image-placeholder"
                style={{ width: `${service.width}px`, height: `${service.height}px` }}
            >
                <div className="service-placeholder-inner">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="48" height="48" rx="4" fill="#c8f0eb" />
                        <path d="M10 36 L18 24 L24 31 L32 18 L38 36 Z" fill="#00bfa5" opacity="0.6" />
                        <circle cx="15" cy="16" r="6" fill="#00bfa5" opacity="0.5" />
                    </svg>
                    <span className="service-img-label">Service Image</span>
                </div>
            </div>
            <div className="service-info">
                <h4 className="service-title">{service.title}</h4>
                <p className="service-description">{service.description}</p>
            </div>
        </div>
    );
};

const ServicesBlock = () => {
    return (
        <section className="services-block">
            <h2 className="services-heading">Our Services</h2>
            <div className="services-grid">
                {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
        </section>
    );
};

export default ServicesBlock;
