import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

const NotificationsScreen = ({ settings, onSave }) => {
    // Usamos el estado local para modificar la configuración
    const [recipeNotif, setRecipeNotif] = useState(settings.recipeNotif);
    const [stockNotif, setStockNotif] = useState(settings.stockNotif);
    const [recipeTime, setRecipeTime] = useState(settings.recipeTime);
    const [stockTime, setStockTime] = useState(settings.stockTime);
    const [saveMessage, setSaveMessage] = useState('');

    const handleSave = () => {
        const newSettings = {
            recipeNotif,
            stockNotif,
            recipeTime,
            stockTime,
        };
        
        // Llama a la función pasada por el componente App para actualizar el estado global
        onSave(newSettings);
        
        // Muestra mensaje de éxito
        setSaveMessage('✅ Configuración guardada.');
        
        // Limpia el mensaje después de 3 segundos
        setTimeout(() => setSaveMessage(''), 3000);
    };


    const Toggle = ({ enabled, setEnabled }) => (
        <button
            onClick={() => setEnabled(!enabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? COLOR_PRIMARY : 'bg-gray-200'}`}
        >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
            />
        </button>
    );

    const TimeInput = ({ value, onChange, disabled }) => (
        <input
            type="time"
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={`py-2 px-3 rounded-lg border border-lime-300 ${COLOR_SECONDARY} ${COLOR_TEXT} font-mono text-lg focus:ring-lime-500 focus:border-lime-500 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        />
    );

    return (
        <div className="flex-grow p-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold title mb-8 text-center">Configuración de Notificaciones</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <Card cursor="cursor-default" className="p-8 space-y-6">
                    <h3 className="text-2xl font-bold mb-4">Notificación de Recetas</h3>
                    
                    <div className="flex justify-between items-center">
                        <p className="text-xl">Permitir notificación</p>
                        <Toggle enabled={recipeNotif} setEnabled={setRecipeNotif} />
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <p className="text-xl">Horario de notificación</p>
                        <TimeInput 
                            value={recipeTime} 
                            onChange={(e) => setRecipeTime(e.target.value)} 
                            disabled={!recipeNotif}
                        />
                    </div>
                </Card>

                <Card cursor="cursor-default" className="p-8 space-y-6">
                    <h3 className="text-2xl font-bold mb-4">Notificación de Stock</h3>
                    
                    <div className="flex justify-between items-center">
                        <p className="text-xl">Permitir notificación</p>
                        <Toggle enabled={stockNotif} setEnabled={setStockNotif} />
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <p className="text-xl">Horario de notificación</p>
                        <TimeInput 
                            value={stockTime} 
                            onChange={(e) => setStockTime(e.target.value)}
                            disabled={!stockNotif}
                        />
                    </div>
                </Card>
            </div>
            <div className='text-center mt-8'>
                 {saveMessage && (
                     <p className="text-lg font-bold text-lime-700 mb-4 transition-all duration-300">
                         {saveMessage}
                     </p>
                 )}
                 <button onClick={handleSave} className={`py-3 px-8 rounded-lg font-bold ${COLOR_BUTTON} shadow-md`}>Guardar Cambios</button>
            </div>
        </div>
    );
};

export default NotificationsScreen;