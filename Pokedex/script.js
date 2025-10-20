const pokemonName = document.querySelector('.pokemon_name');
const pokemonNumber = document.querySelector('.pokemon_number');
const pokemonImage = document.querySelector('.pokemon_image');
const form = document.querySelector('.form');
const input = document.querySelector('.input_search');
const buttonPrev = document.querySelector('.button_prev');
const buttonNext = document.querySelector('.button_next');

let searchPokemon = 1;

const fetchPokemon = async (pokemon) => {

    const apiResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    
    if (apiResponse.status === 200) {
        const data = await apiResponse.json();
        return data;
    }
}

const renderPokemon = async (pokemon) => {

    pokemonName.innerHTML = 'Carregando...';
    pokemonNumber.innerHTML = '';
    

    const data = await fetchPokemon(pokemon);

    if(data){
    pokemonImage.style.display = 'block';
    pokemonName.innerHTML = data.name;
    pokemonNumber.innerHTML = data.id;
    pokemonImage.src = data['sprites']['versions']['generation-v']['black-white']['animated']['front_default'];
    }
    else {
        pokemonImage.style.display = 'none';
        pokemonName.innerHTML = 'Desconhecido';
        pokemonNumber.innerHTML = '';
    }
    

}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderPokemon(input.value.toLowerCase());
    input.value = '';
});

buttonPrev.addEventListener('click', () => {
    const prevPokemon = parseInt(pokemonNumber.innerHTML) - 1;
    if (prevPokemon > 0) {
        renderPokemon(prevPokemon);
    }
});

buttonNext.addEventListener('click', () => {
    const nextPokemon = parseInt(pokemonNumber.innerHTML) + 1;
    renderPokemon(nextPokemon);
});



renderPokemon(searchPokemon);