import React from 'react';
import { observer } from 'mobx-react-lite';
import { gameStore } from '../store/gameStore';
import Header from '../components/Header';

const Publishers = observer(() => {
    return (
        <>
            <Header />
            <div className="min-h-screen bg-[#0f1016] text-white pt-24 px-4 pb-12">
                <div className="container mx-auto">
                    <h1 className="text-4xl font-bold mb-12 text-center">Publishers Destacados</h1>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {gameStore.publishers.map(pub => (
                            <div key={pub.id} className="bg-white p-8 rounded-3xl flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 shadow-xl">
                                <div className="w-full aspect-square flex items-center justify-center p-4">
                                    <img src={pub.logo} alt={pub.name} className="max-w-full max-h-full object-contain" />
                                </div>
                                <h3 className="text-gray-900 font-bold mt-4 text-xl">{pub.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
});

export default Publishers;