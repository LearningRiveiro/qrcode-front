"use client";

import React from 'react';
import { QrCode, LocateFixed, Zap, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: LocateFixed,
    title: "Geolocalización Instantánea",
    description: "Al escanear el QR, tu contacto de emergencia recibe la ubicación precisa del incidente para una asistencia inmediata.",
    color: "text-primary-blue",
  },
  {
    icon: QrCode,
    title: "Perfil Médico Vital",
    description: "Acceso a información crucial (alergias, medicamentos, patologías) protegida por un PIN de seguridad para uso exclusivo del personal de salud.",
    color: "text-secondary-blue",
  },
  {
    icon: Zap,
    title: "Contacto Directo Rápido",
    description: "Un toque para llamar o enviar WhatsApp a los contactos de emergencia, eliminando barreras y segundos críticos.",
    color: "text-accent-green",
  },
  {
    icon: ShieldCheck,
    title: "Máxima Privacidad",
    description: "Tú controlas qué información es visible. Los datos sensibles están encriptados y solo son accesibles con tu PIN seguro.",
    color: "text-red-500",
  },
];

const FeatureSection = () => {
  return (
    <div className="container mx-auto p-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-10 text-primary-blue dark:text-sky-400 border-b border-gray-300 dark:border-gray-700 pb-4">
        Características Clave del Servicio
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-card-bg p-6 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
          >
            <feature.icon size={48} className={`${feature.color} mb-4`} />
            <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
