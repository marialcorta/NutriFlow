import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

import Plato from '../icons/plato.png'
import Recetas from '../icons/receta.png'
import Stock from '../icons/stock.png'
import Notificaciones from '../icons/notis.png'

const HomeScreen = ({ setPage }) => {
  const Tile = ({ title, img, pageName }) => (
    <Card onClick={() => setPage(pageName)} className="flex flex-col items-center justify-center p-6 text-center min-h-[150px]">
      <img 
        src={img} 
        alt={title} 
        className="w-16 h-16 mb-4 object-contain"
      />
      <h3 className="text-xl font-semibold">{title}</h3>
    </Card>
  );

  return (
    <div className="flex-grow p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <Tile title="Plato Nutricional" img={Plato} pageName="nutritionalPlate" />
        <Tile title="Recetas" img={Recetas} pageName="recipes" />
        <Tile title="Stock de Alimentos" img={Stock} pageName="stock" />
        <Tile title="Notificaciones" img={Notificaciones} pageName="notifications" />
      </div>
    </div>
  );
  
};

export default HomeScreen;