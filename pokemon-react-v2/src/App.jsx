import { ListadoPokemon } from './pages/ListadoPokemon.jsx';
import { DetallePokemon } from './pages/DetallePokemon.jsx';

export function App({ pokemons }) {
    let contenido;
    switch (window.location.pathname) {
        case '/detalle': {
            const parametros = new URLSearchParams(window.location.search);
            const id = Number(parametros.get('id'));
            let pokemonEncontrado = null;
            for (const pokemon of pokemons) {
                if (pokemon.id === id) {
                    pokemonEncontrado = pokemon;
                    break;
                }
            }
            if (pokemonEncontrado !== null) {
                contenido = <DetallePokemon pokemon={pokemonEncontrado} />;
            }
            else {
                contenido = <ListadoPokemon pokemons={pokemons} />;
            }
            break;
        }
        default:
            contenido = <ListadoPokemon pokemons={pokemons} />;
            break;
    }
    return (
    <>
      <header className="barra">Pokémon React</header>
      <main>
          {contenido}
      </main>
      <footer>DAM2 · Desarrollo Web en Entorno Cliente</footer>
    </>
  );
}