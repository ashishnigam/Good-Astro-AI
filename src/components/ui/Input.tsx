import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    className = '',
    id,
    icon,
    ...props
}) => {
    const inputId = id || props.name;

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={inputId} className="block text-sm font-medium text-stone-700 mb-1">
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none">
                        {icon}
                    </div>
                )}
                <input
                    id={inputId}
                    className={`w-full ${icon ? 'pl-9' : 'px-3'} py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-mystic-midnight/50 focus:border-mystic-midnight transition-shadow ${error ? 'border-red-500' : 'border-stone-300'
                        } ${className}`}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};
