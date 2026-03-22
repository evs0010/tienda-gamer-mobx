import React from 'react';
import { observer } from 'mobx-react-lite';
import { gameStore } from '../store/gameStore';
import GameCard from '../components/GameCard';
import Header from '../components/Header';

const Favorites = observer(() => {
    return (
        <>
            <Header />
            <div className="min-h-screen bg-[#0f1016] text-white pt-24 px-4 pb-12">
                <div className="container mx-auto">
                    <h1 className="text-4xl font-bold mb-8">Mis Favoritos ({gameStore.favorites.length})</h1>
                    {gameStore.favorites.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {gameStore.favorites.map(game => (
                                <GameCard key={game.id} game={game} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-gray-800/50 rounded-2xl border border-gray-700">
                            <p className="text-gray-400 text-xl">No tienes juegos guardados en favoritos.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
});

export default Favorites;