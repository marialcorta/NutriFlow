import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

const RegisterScreen = ({ setPage }) => {
  const [formData, setFormData] = useState({
    name: '', mail: '', dob: '', user: '', password: '', confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        // En un MVP real usaríamos un modal.
        console.error("Las contraseñas no coinciden."); 
        return;
    }
    // Simulación de registro
    console.log('Datos de registro:', formData);
    console.log("¡Registro exitoso! Por favor, inicia sesión."); 
    setPage('login');
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4">
      <Card cursor="cursor-default" className="max-w-3xl w-full p-8">
        <h2 className="text-4xl font-bold mb-8 text-center">Crear Cuenta</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nombre y Apellido:" name="name" id="registername" value={formData.name} onChange={handleChange} />
          <Input label="Mail:" name="mail" id="registermail" type="email" value={formData.mail} onChange={handleChange} />
          <Input label="Fecha de Nacimiento:" name="dob" id="registerdate" type="date" value={formData.dob} onChange={handleChange} />
          <Input label="Usuario:" name="user" id="registeruser" value={formData.user} onChange={handleChange} />
          <Input label="Contraseña:" name="password" id="registerpass" type="password" value={formData.password} onChange={handleChange} />
          <Input label="Confirmación de contraseña:" name="confirmPassword" id="registercpass" type="password" value={formData.confirmPassword} onChange={handleChange} />

          <button
            type="submit"
            className={`w-full md:w-auto ml-auto py-3 px-8 mt-6 rounded-lg font-bold ${COLOR_BUTTON} shadow-md transition duration-150 block`}
          >
            REGISTRARME
          </button>
        </form>
        <p className={`mt-6 text-center ${COLOR_TEXT}`}>
            Ya tienes cuenta? <a href="#" onClick={() => setPage('login')} className={`${COLOR_ACCENT} font-bold hover:underline`}>Iniciar sesión</a>
        </p>
      </Card>
    </div>
  );
};

export default RegisterScreen;