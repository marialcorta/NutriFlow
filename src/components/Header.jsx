import React from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import MenuIcon from './MenuIcon';
import UserIcon from './UserIcon';

const Header = ({ onMenuClick, onProfileClick }) => (
  <header className={`sticky top-0 w-full fyh-bg p-4 flex justify-between items-center shadow-md z-10`}>
    <button onClick={onMenuClick} className={`p-2 rounded-full fyh-bg`}>
      <MenuIcon className={`${COLOR_TEXT}`} />
    </button>
    <h1 className={`text-3xl font-serif tracking-wider ${COLOR_TEXT} -mt-1 font-bold`}>
      ~NutriFlow~
    </h1>

    <button onClick={onMenuClick} className={`p-2 rounded-full fyh-bg`}>
      <UserIcon className={`${COLOR_TEXT}`} />
    </button>
  </header>
);

export default Header;