import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

const NutritionalPlateScreen = () => {
    const [intolerances, setIntolerances] = useState({
        lactose: false, celiac: false, vegan: false, vegetarian: false
    });
    
    const [metrics, setMetrics] = useState({
        age: '', weight: '', height: '', protein: '', carbs: '', veggies: ''
    });

    // Nuevo estado para mostrar el mensaje de éxito
    const [saveMessage, setSaveMessage] = useState(''); 

    const handleIntoleranceChange = (key) => {
        setIntolerances(prev => ({ ...prev, [key]: !prev[key] }));
    };
    
    const handleMetricChange = (e) => {
        setMetrics(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    // Nueva función para simular el guardado de perfil y mostrar feedback
    const handleSaveProfile = () => {
        // Simulación: en una app real aquí iría la llamada a la base de datos (Firestore)
        console.log("Guardando perfil nutricional...");
        console.log("Métricas:", metrics);
        console.log("Intolerancias:", intolerances);
        
        // Mostrar mensaje de éxito
        setSaveMessage('✅ Perfil guardado exitosamente.');
        
        // Limpiar mensaje después de 3 segundos
        setTimeout(() => {
            setSaveMessage('');
        }, 3000);
    };

    const Checkbox = ({ label, checked, onChange }) => (
        <label className="flex items-center space-x-3 cursor-pointer">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="form-checkbox h-5 w-5 text-lime-600 rounded border-gray-300 focus:ring-lime-500"
            />
            <span className="text-lg">{label}</span>
        </label>
    );

    return (
        <div className="flex-grow p-6 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold title mb-6 text-center">Mi Perfil Nutricional</h2>
            <Card cursor="cursor-default" className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Columna de Datos Biométricos */}
                <div className="space-y-4">
                    <Input label="Edad:" name="age" id="pnedad" type="number" value={metrics.age} onChange={handleMetricChange} placeholder="Ej: 30" />
                    <Input label="Peso (kg):" name="weight" id="pnpeso" type="number" value={metrics.weight} onChange={handleMetricChange} placeholder="Ej: 75" />
                    <Input label="Altura (cm):" name="height" id="pnaltura" type="number" value={metrics.height} onChange={handleMetricChange} placeholder="Ej: 175" />
                    
                    <h3 className="text-2xl font-bold mt-6 mb-3">Intolerancia o dieta especial:</h3>
                    <div className="space-y-2">
                        <Checkbox 
                            label="Intolerancia a la lactosa" 
                            checked={intolerances.lactose} 
                            onChange={() => handleIntoleranceChange('lactose')} 
                        />
                        <Checkbox 
                            label="Dieta Celíaca (Gluten-free)" 
                            checked={intolerances.celiac} 
                            onChange={() => handleIntoleranceChange('celiac')} 
                        />
                        <Checkbox 
                            label="Dieta Vegana" 
                            checked={intolerances.vegan} 
                            onChange={() => handleIntoleranceChange('vegan')} 
                        />
                        <Checkbox 
                            label="Dieta Vegetariana" 
                            checked={intolerances.vegetarian} 
                            onChange={() => handleIntoleranceChange('vegetarian')} 
                        />
                    </div>
                </div>

                {/* Columna de Metas Nutricionales (Mock) */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold">Metas Diarias (gr/día)</h3>
                    <Input label="Proteína (gr):" name="protein" id="pnproteina" type="number" value={metrics.protein} onChange={handleMetricChange} placeholder="Ej: 120" />
                    <Input label="Carbohidratos (gr):" name="carbs" id="pncarbos" type="number" value={metrics.carbs} onChange={handleMetricChange} placeholder="Ej: 300" />
                    <Input label="Vegetales (gr):" name="veggies" id="pnveget" type="number" value={metrics.veggies} onChange={handleMetricChange} placeholder="Ej: 5" />
                </div>
            </Card>

            <div className='text-center mt-8'>
                 {/* Mostrar mensaje de éxito si existe */}
                 {saveMessage && (
                     <p className="text-lg font-bold text-lime-700 mb-4 transition-all duration-300">
                         {saveMessage}
                     </p>
                 )}
                 {/* Llamar a la nueva función handleSaveProfile */}
                 <button onClick={handleSaveProfile} className={`py-3 px-8 rounded-lg font-bold ${COLOR_BUTTON} shadow-md`}>Guardar Perfil</button>
            </div>
        </div>
    );
};

export default NutritionalPlateScreen;