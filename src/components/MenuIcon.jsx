import React from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import Menu from '../icons/menu.png';

const MenuIcon = (props) => (
<img 
    src={Menu} 
    alt="Icono de Menú Personalizado"
    
    style={{ width: '30px', height: '30px' }} 
    
    className="w-6 h-6"
  />
);

export default MenuIcon;