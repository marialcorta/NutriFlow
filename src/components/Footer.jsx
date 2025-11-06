import React from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'

const Footer = () => (
  <footer className="w-full fyh-bg text-white text-xs p-4 flex flex-wrap justify-between md:justify-around mt-auto">
    <p className="w-full md:w-auto mb-2 md:mb-0">Copyright 2025 © Todos los derechos reservados.</p>
    <div className="flex space-x-4">
      <a href="#" className="hover:underline">Contacto</a>
      <a href="#" className="hover:underline">Ayuda</a>
      <a href="#" className="hover:underline">Sobre Nosotros</a>
      <a href="#" className="hover:underline">Términos y Condiciones</a>
    </div>
  </footer>
);

export default Footer;