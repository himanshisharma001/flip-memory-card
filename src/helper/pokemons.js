const POKEMONS = [
	{
		name: 'Bulbasaur',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/001.png',
	},
	{
		name: 'Ivysaur',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/002.png',
	},
	{
		name: 'Venusaur',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/003.png',
	},
	{
		name: 'Charmander',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/004.png',
	},
	{
		name: 'Charmeleon',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/005.png',
	},
	{
		name: 'Charizard',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/006.png',
	},
	{
		name: 'Squirtle',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/007.png',
	},
	{
		name: 'Wartortle',
		image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/008.png',
	},
];

const getPokemons = (count = 2) => {
	const res = [];
	for (let i = 0; i < count; i++) {
		res.push({
			name: POKEMONS[i].name,
			image: POKEMONS[i].image,
			status: '',
		});
		res.push({
			name: POKEMONS[i].name,
			image: POKEMONS[i].image,
			status: '',
		});
	}

	return res.sort(() => Math.random() - 0.5);
};

export { getPokemons };