import { makeAutoObservable, reaction } from "mobx";

class GameStore {
    games = [];
    filteredGames = [];
    juegosPopulares = [];
    favorites = [];
    events = [];
    publishers = [];
    
    selectedGame = null;
    
    searchTerm = '';
    selectedGenre = null;
    selectedTag = null;
    currentPage = 1;
    itemsPerPage = 8;
    cargando = false;
    user = null;

    constructor() {
        makeAutoObservable(this);
        this.loadInitialData();
        
        reaction(
            () => this.favorites.slice(),
            (favs) => localStorage.setItem('favorites', JSON.stringify(favs))
        );
    }

    loadInitialData() {
        const storedUser = localStorage.getItem('user');
        if (storedUser) this.user = JSON.parse(storedUser);

        const storedFavs = localStorage.getItem('favorites');
        if (storedFavs) this.favorites = JSON.parse(storedFavs);

        this.events = [
            { id: 1, title: 'E3 2024', date: '2024-06-12', description: 'La conferencia más grande de videojuegos.', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800' },
            { id: 2, title: 'Gamescom', date: '2024-08-21', description: 'El corazón del gaming en Europa.', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800' },
            { id: 3, title: 'Tokyo Game Show', date: '2024-09-26', description: 'Las novedades más grandes de Asia.', image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&q=80&w=800' },
            { id: 4, title: 'The Game Awards', date: '2024-12-12', description: 'Celebrando lo mejor del año.', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800' },
            { id: 5, title: 'Summer Game Fest', date: '2024-06-07', description: 'Estrenos mundiales exclusivos.', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800' },
            { id: 6, title: 'PAX West', date: '2024-09-01', description: 'Para los jugadores, por los jugadores.', image: 'https://images.unsplash.com/photo-1511882150382-421056ac8d89?auto=format&fit=crop&q=80&w=800' }
        ];

        this.publishers = [
            { id: 1, name: 'Nintendo', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Nintendo.svg/600px-Nintendo.svg.png' },
            { id: 2, name: 'Sony', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Sony_logo.svg/600px-Sony_logo.svg.png' },
            { id: 3, name: 'Xbox', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Xbox_one_logo.svg/600px-Xbox_one_logo.svg.png' },
            { id: 4, name: 'Ubisoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Ubisoft_logo.svg/600px-Ubisoft_logo.svg.png' },
        ];
    }
    
    setGames(juegos) {
        this.games = juegos;
        this.applyFilters();
    }

    toggleFavorite(game) {
        const index = this.favorites.findIndex(f => f.id === game.id);
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(game);
        }
    }

    isFavorite(gameId) {
        return this.favorites.some(f => f.id === gameId);
    }

    setJuegosPopulares(juegos) {
        this.juegosPopulares = juegos;
    }

    setSelectedGame(juego) {
        this.selectedGame = juego;
    }

    setSearchTerm(term) {
        this.searchTerm = term;
        this.currentPage = 1;
        this.applyFilters();
    }

    setGenre(genre) {
        this.selectedGenre = genre === this.selectedGenre ? null : genre;
        this.selectedTag = null; 
        this.currentPage = 1;
        this.applyFilters();
    }

    setTag(tag) {
        this.selectedTag = tag === this.selectedTag ? null : tag;
        this.selectedGenre = null;
        this.currentPage = 1;
        this.applyFilters();
    }

    applyFilters() {
        let result = this.games;
        if (this.searchTerm) {
            result = result.filter(g => g.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
        }
        if (this.selectedGenre) {
            result = result.filter(g => g.genres?.some(gen => gen.name === this.selectedGenre));
        }
        if (this.selectedTag) {
            result = result.filter(g => g.tags?.some(t => t.name === this.selectedTag));
        }
        this.filteredGames = result;
    }

    setPage(page) {
        this.currentPage = page;
    }

    get paginatedGames() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        return this.filteredGames.slice(start, start + this.itemsPerPage);
    }

    get totalPages() {
        return Math.ceil(this.filteredGames.length / this.itemsPerPage);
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