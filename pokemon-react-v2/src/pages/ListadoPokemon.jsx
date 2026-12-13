import * as elementos from '../ui/elementosPokemon.jsx';
import * as utilidadesPokemon from '../utils/pokemon.js';
import { useState } from 'react';
import { filtrarYOrdenar} from '../utils/ejercicios.js';
import { compararAltura } from '../utils/ejercicios.js';
import { compararPeso } from '../utils/ejercicios.js';

export function ListadoPokemon({ pokemons }) {
  const opcionesTipo = elementos.crearOpcionesTipo(pokemons);

  const [vista, setVista] = useState('listado');
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [alturaMin, setAlturaMin] = useState('');
  const [pesoMax, setPesoMax] = useState('');
  const [orden, setOrden] = useState('nombre');
  const [direccion, setDireccion] = useState('asc');
  const [idsSeleccionados, setIdsSeleccionados] = useState([]);
  const [resultadoComparacion, setResultadoComparacion] = useState('');

  const pokemonsFiltrados = filtrarYOrdenar(pokemons, nombre, tipo, alturaMin, pesoMax, orden, direccion);

  const pokemonsSeleccionados = [];
  for (const pokemon of pokemons) {
    if (idsSeleccionados.includes(pokemon.id)) {
      pokemonsSeleccionados.push(pokemon);
    }
  }

  let textoSeleccion = 'Ninguno';
  if (pokemonsSeleccionados.length === 1) {
    textoSeleccion = pokemonsSeleccionados[0].nombre;
  }
  else if (pokemonsSeleccionados.length === 2) {
    textoSeleccion =
      pokemonsSeleccionados[0].nombre + ', ' +
      pokemonsSeleccionados[1].nombre;
  }

  function manejoCambiarVista() {
    setVista(vista === 'listado' ? 'galeria' : 'listado');
  }

  function manejoNombre(cambio) {
    setNombre(cambio.target.value);
  }

  function manejoTipo(cambio) {
    setTipo(cambio.target.value);
  }

  function manejoAlturaMin(cambio) {
    setAlturaMin(cambio.target.value);
  }

  function manejoPesoMax(cambio) {
    setPesoMax(cambio.target.value);
  }

  function manejoOrden(cambio) {
    setOrden(cambio.target.value);
  }

  function manejoDireccion(cambio) {
    setDireccion(cambio.target.value);
  }

  function manejoSeleccion(cambio) {
    const id = Number(cambio.target.dataset.pokemonId);

    if (cambio.target.checked) {
      if (idsSeleccionados.length < 2 && !idsSeleccionados.includes(id)) {
        setIdsSeleccionados(idsSeleccionados.concat([id]));
        setResultadoComparacion('');
      }
    }
    else {
      const idsRestantes = [];
      for (const idSeleccionado of idsSeleccionados) {
        if (idSeleccionado !== id) {
          idsRestantes.push(idSeleccionado);
        }
      }
      setIdsSeleccionados(idsRestantes);
      setResultadoComparacion('');
    }
  }

  function manejoCompararAltura() {
    if (pokemonsSeleccionados.length === 2) {
      const resultado = compararAltura(
          pokemonsSeleccionados[0],
          pokemonsSeleccionados[1]
      );
      setResultadoComparacion(resultado);
    }
  }

  function manejoCompararPeso() {
    if (pokemonsSeleccionados.length === 2) {
      const resultado = compararPeso(
          pokemonsSeleccionados[0],
          pokemonsSeleccionados[1]
      );
      setResultadoComparacion(resultado);
    }
  }

  return (
    <>
      <h1>Pokédex</h1>
      <p>Catálogo de los primeros {utilidadesPokemon.LIMITE} Pokémon de PokeAPI. Selecciona dos para compararlos.</p>

      <div className="selector-vista">
        <button type="button" onClick={manejoCambiarVista}>
          {vista === 'listado' ? 'Ver galería' : 'Ver listado'}
        </button>
      </div>

      <div className="filtros">
        <label>Nombre<input name="nombre" type="search" value={nombre} onChange={manejoNombre}/></label>
        <label>Tipo
          <select name="tipo" value={tipo} onChange={manejoTipo}>
            <option value="">Todos</option>
            {opcionesTipo}
          </select>
        </label>
        <label>Altura mínima (m)<input name="alturaMin" type="number" min="0" step="any" value={alturaMin} onChange={manejoAlturaMin}/></label>
        <label>Peso máximo (kg)<input name="pesoMax" type="number" min="0" step="any" value={pesoMax} onChange={manejoPesoMax}/></label>
        <label>Ordenar por
          <select name="orden" value={orden} onChange={manejoOrden}>
            <option value="nombre">Nombre</option>
            <option value="altura">Altura</option>
            <option value="peso">Peso</option>
          </select>
        </label>
        <label>Dirección
          <select name="direccion" value={direccion} onChange={manejoDireccion}>
            <option value="asc">Ascendente</option>
            <option value="desc">Descendente</option>
          </select>
        </label>
      </div>

      <section className="comparacion" aria-labelledby="titulo-comparacion">
        <h2 id="titulo-comparacion">Comparar Pokémon</h2>
        <p id="seleccion-pokemon" aria-live="polite">Seleccionados ({pokemonsSeleccionados.length}/2) · {textoSeleccion}</p>
        <button type="button" onClick={manejoCompararAltura} >Comparar altura</button>
        <button type="button" onClick={manejoCompararPeso} >Comparar peso</button>
        <output id="resultado-comparacion" aria-live="polite"> {resultadoComparacion} </output>
      </section>

      <p role="status"><span id="cantidad-pokemon">{pokemonsFiltrados.length}</span> de {pokemons.length} Pokémon</p>
      <p id="sin-coincidencias" hidden={pokemonsFiltrados.length > 0}>No hay Pokémon que coincidan con los filtros.</p>
      <div className={vista === 'listado' ? 'tabla' : 'galeria-pokemon'}>
          {vista === 'listado'
              ? elementos.crearTabla(pokemonsFiltrados, idsSeleccionados, manejoSeleccion)
              : elementos.crearTarjetas(pokemonsFiltrados, idsSeleccionados, manejoSeleccion)}
      </div>
    </>
  );
}