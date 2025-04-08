import React, { useState, useEffect } from 'react'
import { X, Eye, EyeOff } from "lucide-react"

function Login({ isOpen, onClose }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    
    useEffect(() => {
      if (!isOpen) {
          setEmail("");
          setPassword("");
          setRememberMe(false);
          setShowPassword(false);
      }
  }, [isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ email, password, rememberMe });
        onClose();
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop - correction du onClick */}
            <div 
                className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-all duration-300" 
                onClick={onClose}
            />

            <div className={`relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl transform transition-all duration-300 ${
                isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}>
                {/* Bouton X - correction du z-index */}
                <button
                    onClick={(e) => {
                        e.stopPropagation(); // Empêche la propagation au backdrop
                        onClose();
                    }}
                    className="absolute right-4 top-4 z-10 rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="mb-6 text-center">
                    <h2 className="text-2xl font-bold text-gray-900">Connexion</h2>
                    <p className="mt-1 text-gray-600">Accédez à votre compte</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Champ email inchangé */}
                    <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            className="block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-[#4375F2] focus:ring-[#4375F2]"
                            placeholder="votre@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoFocus
                        />
                    </div>

                    {/* Champ mot de passe - correction majeure */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Mot de passe
                            </label>
                            <a href="#" className="text-sm font-medium text-[#4375F2] hover:text-[#4375F2]">
                                Mot de passe oublié?
                            </a>
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                className="block w-full rounded-md border border-gray-300 p-2 pr-10 shadow-sm focus:border-[#4375F2] focus:ring-[#4375F2]"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700"
                                onClick={togglePasswordVisibility}
                                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                            >
                                {showPassword ? 
                                    <Eye className="h-5 w-5" /> : 
                                    <EyeOff className="h-5 w-5" />
                                }
                            </button>
                        </div>
                    </div>

                
                    <div className="flex items-center space-x-2">
                        <input
                            id="remember"
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300 text-[#4375F2] focus:ring-[#4375F2]"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        <label htmlFor="remember" className="text-sm font-medium text-gray-700">
                            Se souvenir de moi
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-md bg-[#4375F2] px-4 py-2 text-white transition-colors hover:bg-[#3a6bd9]"
                    >
                        Se connecter
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Pas encore de compte?{" "}
                    <a href="#" className="font-medium text-[#4375F2] hover:text-[#4375F2]">
                        S'inscrire
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Login;