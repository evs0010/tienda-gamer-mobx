import React from 'react';
import { observer } from 'mobx-react-lite';
import { gameStore } from '../store/gameStore';
import Header from '../components/Header';

const Events = observer(() => {
    return (
        <>
            <Header />
            <div className="min-h-screen bg-[#0f1016] text-white pt-24 px-4 pb-12">
                <div className="container mx-auto max-w-5xl">
                    <h1 className="text-4xl font-bold mb-12 text-center">Eventos Gamer</h1>
                    <div className="space-y-8">
                        {gameStore.events.map((event) => (
                            <div key={event.id} className="flex flex-col md:flex-row bg-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-800">
                                <div className="md:w-1/3 h-48 md:h-auto">
                                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6 md:w-2/3 flex flex-col justify-center">
                                    <span className="text-purple-400 font-mono text-sm mb-2">{event.date}</span>
                                    <h2 className="text-2xl font-bold mb-3">{event.title}</h2>
                                    <p className="text-gray-400 mb-4">{event.description}</p>
                                    <button className="self-start px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">Más información</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
});

export default Events;