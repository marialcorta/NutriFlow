import React from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'

const Input = ({ label, className = '', ...props }) => (
    <div className="mb-4">
        <label className={`block ${COLOR_TEXT} font-medium mb-1`}>{label}</label>
        <input
            {...props}
            className={`w-full p-3 border border-lime-300 rounded-lg focus:ring-lime-500 focus:border-lime-500 transition duration-150 ${className}`}
            required
        />
    </div>
);

export default Input;