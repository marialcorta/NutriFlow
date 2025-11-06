import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

const RecipeDetailScreen = ({ recipe, setPage }) => {
  return (
    <div className="flex-grow p-6 max-w-4xl mx-auto">
      <button 
        onClick={() => setPage('recipes')} 
        className={`flex items-center text-lg font-semibold mb-6 ${COLOR_ACCENT} hover:text-lime-500 transition duration-150`}
      >
        <ArrowLeftIcon className="w-5 h-5 mr-2" />
        Volver a Recetas
      </button>

      <Card cursor="cursor-default" className="p-8">
        <h2 className="text-4xl font-bold mb-6 text-center">{recipe.name}</h2>
        
        <img 
          src={recipe.img} 
          alt={`Imagen de ${recipe.name}`} 
          className="w-full h-auto rounded-xl mb-8 object-cover shadow-md"
          onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/e6f9e2/000?text=No+Image" }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ingredientes */}
          <div>
            <h3 className="text-2xl font-bold mb-4 border-b-2 border-lime-300 pb-2">Ingredientes</h3>
            <ul className="list-disc list-inside space-y-2">
              {recipe.ingredients.map((item, index) => (
                <li key={index} className="text-lg">{item}</li>
              ))}
            </ul>
          </div>

          {/* Pasos */}
          <div>
            <h3 className="text-2xl font-bold mb-4 border-b-2 border-lime-300 pb-2">Preparación</h3>
            <ol className="list-decimal list-inside space-y-3">
              {recipe.steps.map((step, index) => (
                <li key={index} className="text-lg pl-1">{step}</li>
              ))}
            </ol>
          </div>
        </div>

      </Card>
      
      <div className="mt-8 text-center">
        <p className={`${COLOR_ACCENT} text-lg font-medium`}>Ajustado a tu perfil nutricional.</p>
      </div>
    </div>
  );
};

export default RecipeDetailScreen;