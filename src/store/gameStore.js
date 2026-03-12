import { makeAutoObservable } from "mobx";

class GameStore {
    games = [];
    juegosPopulares = [];
    selectedGame = null;
    pagina = 1;
    cargando = false;
    user = null;

    constructor() {
        makeAutoObservable(this);
        const usuarioGuardado = localStorage.getItem('user');
        if (usuarioGuardado) {
            this.user = JSON.parse(usuarioGuardado);
        }
        const juegoGuardado = localStorage.getItem('selectedGame');
        if (juegoGuardado) {
            this.selectedGame = JSON.parse(juegoGuardado);
        }
    }
    
    setGames(juegos) {
        this.games = juegos;
    }

    setJuegosPopulares(juegos) {
        this.juegosPopulares = juegos;
    }

    setSelectedGame(juego) {
        this.selectedGame = juego;
        localStorage.setItem('selectedGame', JSON.stringify(juego));
    }

    setPagina(valor) {
        this.pagina = valor;
    }

    setCargando(valor) {
        this.cargando = valor;
    }

    setUser(usuario) {
        this.user = usuario;
        localStorage.setItem('user', JSON.stringify(usuario));
    }

    logout() {
        this.user = null;
        localStorage.removeItem('user');
    }
}

export const gameStore = new GameStore();