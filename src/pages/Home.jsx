import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import GameCard from '../components/GameCard';
import { gameStore } from '../store/gameStore';
import { obtenerJuegosPopulares } from '../services/api';

const Home = observer(() => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const catalogoRef = React.useRef(null);

    useEffect(() => {
        const cargarJuegos = async () => {
            gameStore.setCargando(true);
            try {
                const datos = await obtenerJuegosPopulares();
                if (datos && datos.results) {
                    gameStore.setJuegosPopulares(datos.results.slice(0, 5));
                    if(gameStore.games.length === 0) {
                        gameStore.setGames(datos.results);
                    }
                }
            } catch (error) {
                console.error("Error al obtener juegos", error);
            } finally {
                gameStore.setCargando(false);
            }
        };
        cargarJuegos();
    }, []);

    useEffect(() => {
        if (gameStore.juegosPopulares.length === 0) return;
        const intervalo = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % gameStore.juegosPopulares.length);
        }, 6000);
        return () => clearInterval(intervalo);
    }, [gameStore.juegosPopulares.length]);

    const handleCategoryClick = (genre) => {
        gameStore.setGenre(genre);
        if (catalogoRef.current) {
            catalogoRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const categories = [
        { name: 'Action', label: 'Acción', color: 'from-red-500 to-orange-500' },
        { name: 'RPG', label: 'Rol (RPG)', color: 'from-blue-500 to-cyan-500' },
        { name: 'Strategy', label: 'Estrategia', color: 'from-green-500 to-emerald-500' },
        { name: 'Shooter', label: 'Shooters', color: 'from-purple-500 to-pink-500' },
        { name: 'Adventure', label: 'Aventura', color: 'from-yellow-500 to-amber-500' },
        { name: 'Indie', label: 'Indie', color: 'from-indigo-500 to-violet-500' },
    ];

    return (
        <>
            <Header />
            <main className="pt-20 min-h-screen">
                
                <section className="relative h-[600px] w-full overflow-hidden">
                    {gameStore.cargando ? (
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                        </div>
                    ) : (
                        <div className="relative w-full h-full">
                            {gameStore.juegosPopulares.map((juego, index) => (
                                <div 
                                    key={juego.id} 
                                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                                >
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-linear transform scale-100 hover:scale-105"
                                        style={{ backgroundImage: `url(${juego.background_image})` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                                    <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
                                        <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block shadow-lg">DESTACADO</span>
                                        <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                                            {juego.name}
                                        </h2>
                                        <Link
                                            to={`/game/${juego.id}`}
                                            className="btn-primary inline-block px-6 py-3"
                                        >
                                            Ver Detalles
                                        </Link>
                                    </div>
                                </div>
                            ))}
                            <div className="absolute bottom-8 right-8 flex gap-2 z-20">
                                {gameStore.juegosPopulares.map((_, idx) => (
                                    <button 
                                        key={idx} 
                                        onClick={() => setCurrentSlide(idx)}
                                        className={`h-2 rounded-full transition-all ${idx === currentSlide ? 'w-8 bg-purple-500' : 'w-2 bg-gray-500'}`}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                <section className="py-16 container mx-auto px-6">
                    <h3 className="text-2xl font-bold text-white mb-8 border-l-4 border-purple-500 pl-4">Explorar por Género</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat.name}
                                onClick={() => handleCategoryClick(cat.name)}
                                className={`h-32 rounded-xl bg-gradient-to-br ${cat.color} p-4 flex flex-col justify-end items-start text-white shadow-lg hover:scale-105 transition-transform group overflow-hidden relative`}
                            >
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                <span className="relative z-10 font-bold text-lg">{cat.label}</span>
                                <span className="relative z-10 text-xs opacity-75">Ver juegos →</span>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="py-12 bg-gray-900/50">
                    <div className="container mx-auto px-6">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold text-white">Próximos Eventos</h3>
                            <Link to="/events" className="text-purple-400 hover:text-purple-300">Ver todos →</Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {gameStore.events.slice(0, 3).map(event => (
                                <div key={event.id} className="relative rounded-xl overflow-hidden h-48 group cursor-pointer">
                                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform"/>
                                    <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-4">
                                        <p className="text-purple-400 text-xs font-bold">{event.date}</p>
                                        <h4 className="text-white font-bold text-lg">{event.title}</h4>
                                        <p className="text-gray-300 text-xs line-clamp-1">{event.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 bg-black">
                    <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        <div className="p-4">
                            <div className="text-4xl mb-4">🚀</div>
                            <h4 className="text-white font-bold mb-2">Lanzamientos Rápidos</h4>
                            <p className="text-gray-500 text-sm">Accede a los últimos títulos en cuanto salgan al mercado.</p>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl mb-4">💎</div>
                            <h4 className="text-white font-bold mb-2">Ediciones Coleccionista</h4>
                            <p className="text-gray-500 text-sm">Items exclusivos para los verdaderos fans.</p>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl mb-4">🛡️</div>
                            <h4 className="text-white font-bold mb-2">Compra Segura</h4>
                            <p className="text-gray-500 text-sm">Tus transacciones están protegidas al 100%.</p>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl mb-4">💬</div>
                            <h4 className="text-white font-bold mb-2">Soporte 24/7</h4>
                            <p className="text-gray-500 text-sm">Estamos aquí para ayudarte en cualquier momento.</p>
                        </div>
                    </div>
                </section>

                <section ref={catalogoRef} className="py-24 px-6 container mx-auto text-center">
                    <h3 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 mb-6">
                        Catálogo Completo
                    </h3>
                    
                    <div className="flex justify-center gap-4 mb-8">
                         {gameStore.selectedTag && (
                            <span className="bg-purple-600 text-white px-4 py-1 rounded-full flex items-center gap-2">
                                Tag: {gameStore.selectedTag} 
                                <button onClick={() => gameStore.setTag(null)}>×</button>
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                        {gameStore.paginatedGames.map(game => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </div>

                </section>

                <section className="py-20 bg-gradient-to-r from-purple-900 to-blue-900">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Únete a la comunidad</h2>
                        <p className="text-blue-200 mb-8 max-w-2xl mx-auto">Recibe noticias sobre lanzamientos, ofertas exclusivas y eventos directamente en tu correo. ¡No hacemos spam!</p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
                            <input type="email" placeholder="tu@email.com" className="px-6 py-3 rounded-full bg-white/10 text-white placeholder-blue-200 border border-white/20 focus:outline-none focus:bg-white/20 w-full" />
                            <button className="px-8 py-3 rounded-full bg-white text-purple-900 font-bold hover:bg-gray-100 transition-colors">
                                Suscribirse
                            </button>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
});

export default Home;