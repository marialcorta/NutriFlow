import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { useState, useEffect, useCallback } from 'react';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import RegisterScreen from './screens/RegisterScreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import RecipesScreen from './screens/RecipesScreen';
import StockScreen from './screens/StockScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import NutritionalPlateScreen from './screens/NutritionalPlateScreen';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from './constants'
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';


// CRÍTICO: Debe obtener el elemento 'root' y renderizar el componente App
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// );

// --- MAIN APP COMPONENT ---

const App = () => {
  // State for user authentication and navigation
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [currentPage, setCurrentPage] = useState('login'); 
  const [selectedRecipe, setSelectedRecipe] = useState(null); 
  
  // Nuevo estado para la configuración de notificaciones
  const [notificationSettings, setNotificationSettings] = useState({
      recipeNotif: true,
      stockNotif: true,
      recipeTime: '09:00',
      stockTime: '18:00',
  });
  
  const handleSaveNotifications = (newSettings) => {
      setNotificationSettings(newSettings);
      console.log('Notificaciones guardadas:', newSettings);
  };


  const renderPage = useCallback(() => {
    if (!isLoggedIn) {
      if (currentPage === 'register') {
        return <RegisterScreen setPage={setCurrentPage} />;
      }
      return <LoginScreen setPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} />;
    }

    // Logged In Views
    switch (currentPage) {
      case 'home':
        return <HomeScreen setPage={setCurrentPage} />;
      case 'recipes':
        return <RecipesScreen setPage={setCurrentPage} setSelectedRecipe={setSelectedRecipe} />;
      case 'recipeDetail': // Nueva pantalla
        if (!selectedRecipe) return <RecipesScreen setPage={setCurrentPage} setSelectedRecipe={setSelectedRecipe} />; // Fallback
        return <RecipeDetailScreen recipe={selectedRecipe} setPage={setCurrentPage} />;
      case 'stock':
        return <StockScreen />;
      case 'notifications':
        return <NotificationsScreen 
            settings={notificationSettings} 
            onSave={handleSaveNotifications} 
        />;
      case 'nutritionalPlate':
        return <NutritionalPlateScreen />;
      case 'logout':
        setIsLoggedIn(false);
        setCurrentPage('login');
        return <LoginScreen setPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} />;
      default:
        return <HomeScreen setPage={setCurrentPage} />;
    }
  }, [isLoggedIn, currentPage, selectedRecipe, notificationSettings]); // Agregamos notificationSettings como dependencia
  
  const handleProfileClick = () => {
    if (isLoggedIn) {
        // Simple log out for MVP
        setCurrentPage('logout');
    } else {
        setCurrentPage('login');
    }
  };
  
  const handleMenuClick = () => {
      // In a real app, this would open a side menu. For the MVP, we navigate home.
      if (isLoggedIn) {
          setCurrentPage('home');
      }
  }


  return (
    <div className={`min-h-screen flex flex-col font-sans ${COLOR_PRIMARY} transition-colors duration-300`}>
      {(isLoggedIn || currentPage === 'login' || currentPage === 'register') && (
        <Header onMenuClick={handleMenuClick} onProfileClick={handleProfileClick} />
      )}
      
      <main className="flex-grow p-4">
        {renderPage()}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;