import React from "react";
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'

const Card = ({ children, className = '', onClick, cursor = 'cursor-pointer' }) => (
  <div
    className={`p-6 rounded-xl shadow-lg ${COLOR_SECONDARY} ${COLOR_TEXT} transition-transform duration-200 ${onClick ? 'hover:scale-[1.02]' : 'hover:scale-[1.0]'} ${className} ${onClick ? cursor : 'cursor-default'}`}
    onClick={onClick}
  >
    {children}
  </div>
);

export default Card;