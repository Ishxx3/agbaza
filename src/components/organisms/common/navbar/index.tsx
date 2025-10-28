import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <nav className="h-16 w-full bg-primary shadow-md sticky top-0 z-50">
            <div className="h-full w-full max-w-full mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="bg-white p-2 rounded-full w-10 h-10 flex items-center justify-center">
                        <span className="text-primary text-xl font-bold">+</span>
                    </div>
                    <h1 className="text-xl font-bold text-white">
                        agbaza
                    </h1>
                </div>
                <div className="hidden md:flex items-center space-x-6">
                    {location.pathname.startsWith('/patient-app') ? (
                        // Navigation pour les patients
                        <>
                            <button className="text-white">Mes Consultations</button>
                            <button className="text-white">Mon Dossier</button>
                            <button className="text-white">Vaccinations</button>
                        </>
                    ) : location.pathname.startsWith('/ministere') ? (
                        // Navigation pour le ministère
                        <>
                            <button className="text-white">Statistiques</button>
                            <button className="text-white">Établissements</button>
                            <button className="text-white">Professionnels</button>
                        </>
                    ) : location.pathname.startsWith('/etablissement') ? (
                        // Navigation pour les établissements
                        <>
                            <button className="text-white">Tableau de bord</button>
                            <button className="text-white">Services</button>
                            <button className="text-white">Personnel</button>
                        </>
                    ) : (
                        // Navigation pour les professionnels de santé
                        <>
                            <button 
                                onClick={() => navigate('/dashboard')}
                                className={`hover:text-light transition-colors ${isActive('/dashboard') ? 'text-light' : 'text-white'}`}
                            >
                                Accueil
                            </button>
                            <button 
                                onClick={() => navigate('/patients')}
                                className={`hover:text-light transition-colors ${isActive('/patients') ? 'text-light' : 'text-white'}`}
                            >
                                Patients
                            </button>
                            <button 
                                onClick={() => navigate('/consultations')}
                                className={`hover:text-light transition-colors ${isActive('/consultations') ? 'text-light' : 'text-white'}`}
                            >
                                Consultations
                            </button>
                            <button 
                                onClick={() => navigate('/notifications')}
                                className={`hover:text-light transition-colors ${isActive('/notifications') ? 'text-light' : 'text-white'}`}
                            >
                                Notifications
                            </button>
                        </>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => navigate('/login')}
                        className="bg-light text-primary px-4 py-2 rounded-lg hover:bg-medium transition-colors text-sm font-semibold"
                    >
                        Déconnexion
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
