import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

const StockScreen = () => {
  const [stock, setStock] = useState(MOCK_STOCK);
  // 1. Nuevo estado para el nombre del nuevo ítem
  const [newItemName, setNewItemName] = useState(''); 

  const handleQuantityChange = (id, delta) => {
    setStock(prevStock =>
      prevStock.map(item =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
      )
    );
  };
  
  // 2. Función para añadir un nuevo ítem
  const handleAddItem = () => {
    if (newItemName.trim() === '') {
      // Usar console.log/error en lugar de alert/window.alert
      console.error("El nombre del alimento no puede estar vacío."); 
      return;
    }

    const newItem = {
      // Genera un ID temporal único (en un entorno real, Firestore lo haría)
      id: Date.now(), 
      name: newItemName.trim(),
      quantity: 1, // Inicia con 1 por defecto
    };

    setStock(prevStock => [...prevStock, newItem]);
    setNewItemName(''); // Limpia el input después de añadir
  };

  // Permite añadir al presionar Enter en el input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  }


  return (
    <div className="flex-grow p-6 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold title mb-6 text-center">Stock de Alimentos</h2>
      <div className="space-y-4">
        {stock.map((item) => (
          <Card key={item.id} cursor="cursor-default" className="flex justify-between items-center p-4">
            <span className="text-lg font-semibold">{item.name}</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleQuantityChange(item.id, -1)}
                className={`w-8 h-8 rounded-full ${COLOR_BUTTON} flex items-center justify-center`}
              >
                -
              </button>
              <span className="text-xl font-bold w-12 text-center">{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(item.id, 1)}
                className={`w-8 h-8 rounded-full ${COLOR_BUTTON} flex items-center justify-center`}
              >
                +
              </button>
            </div>
          </Card>
        ))}
        {/* Lógica para añadir nuevo ítem */}
        <Card cursor="cursor-default" className="flex justify-between items-center p-4 border-dashed border-2 border-lime-300 hover:bg-lime-100/70">
            <input 
                type="text" 
                placeholder="Añadir nuevo alimento..." 
                className="bg-transparent focus:outline-none w-full"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                onKeyPress={handleKeyPress} // Maneja la tecla Enter
            />
            <button 
                onClick={handleAddItem} // Conecta el botón a la función
                className={`${COLOR_BUTTON} py-1 px-4 text-sm rounded-lg ml-2`}
            >
                Añadir
            </button>
        </Card>
      </div>
    </div>
  );
};

export default StockScreen;

const MOCK_STOCK = [
  // --- Proteínas y Carnes ---
  { id: 1, name: 'Pechuga de pollo', quantity: 4 },
  { id: 10, name: 'Peceto', quantity: 1 },
  { id: 37, name: 'Bondiola de cerdo', quantity: 1 },

  // --- Vegetales y Hongos ---
  { id: 2, name: 'Cebolla', quantity: 6 },
  { id: 4, name: 'Lechuga', quantity: 3 },
  { id: 5, name: 'Tomate', quantity: 2 },
  { id: 3, name: 'Pimiento rojo', quantity: 4 },
  { id: 12, name: 'Zanahoria', quantity: 2 },
  { id: 11, name: 'Diente de ajo', quantity: 2 },
  { id: 27, name: 'Hongos', quantity: 1 },
  { id: 32, name: 'Cebolla de verdeo', quantity: 1 },
  { id: 33, name: 'Pimiento verde', quantity: 1 },
  { id: 34, name: 'Pimiento amarillo', quantity: 1 },
  { id: 43, name: 'Apio', quantity: 1 },

  // --- Granos, Harinas y Pastas ---
  { id: 14, name: 'Harina', quantity: 1 },
  { id: 30, name: 'Arroz', quantity: 1 },
  { id: 36, name: 'Pan de wrap', quantity: 1 },
  { id: 20, name: 'Pan rallado', quantity: 1 },
  { id: 45, name: 'Pan Lactal', quantity: 1 },
  { id: 51, name: 'Tortillas de maíz o harina', quantity: 1 },

  // --- Lácteos y Huevos ---
  { id: 18, name: 'Queso ralladoo', quantity: 2 },
  { id: 21, name: 'Huevo', quantity: 2 },
  { id: 29, name: 'Manteca', quantity: 1 },
  
  // --- Líquidos y Bases ---
  { id: 7, name: 'Aceite de girasol', quantity: 4 },
  { id: 23, name: 'Aceite de oliva virgen extra', quantity: 3 },
  { id: 15, name: 'Agua', quantity: 2 },
  { id: 28, name: 'Vino', quantity: 1 },
  { id: 25, name: 'Limón', quantity: 2 },
  { id: 9, name: 'Vinagre de manzana', quantity: 2 },

  // --- Salsas y Condimentos ---
  { id: 6, name: 'Sal', quantity: 5 },
  { id: 26, name: 'Pimienta negra', quantity: 3 },
  { id: 13, name: 'Mostaza', quantity: 2 },
  { id: 46, name: 'Mayonesa', quantity: 1 },
  { id: 53, name: 'Salsa', quantity: 1 },
  { id: 8, name: 'Orégano', quantity: 1 },
  { id: 47, name: 'Comino en polvo', quantity: 1 },
  { id: 48, name: 'Chile en polvo', quantity: 1 },
  { id: 49, name: 'Ajo en polvo', quantity: 1 },
  { id: 50, name: 'Cebolla en polvo', quantity: 1 },
]