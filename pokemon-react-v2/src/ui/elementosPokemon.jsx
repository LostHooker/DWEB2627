function crearFila(fila, idsSeleccionados, manejarSeleccion){
    const seleccionado = idsSeleccionados.includes(fila.id);
    return (
    <tr key={fila.id} id={'fila-' + fila.id} className={seleccionado ? 'pokemon-seleccionado' : ''}>
      <td>
        <input
          type="checkbox"
          aria-label={'Seleccionar a ' + fila.nombre}
          id={'seleccion-' + fila.id}
          data-pokemon-id={fila.id}
          checked={seleccionado}
          onChange={manejarSeleccion}
        />
      </td>
      <th scope="row">{fila.nombre}</th>
      <td>{fila.tipos.join(', ')}</td>
      <td>{String(fila.altura).replace('.', ',')} m</td>
      <td>{String(fila.peso).replace('.', ',')} kg</td>
        <td>
            <a className="boton-detalle" href={'/detalle?id=' + fila.id}>
                Ver detalle
            </a>
        </td>
    </tr>
  );
}

// La plantilla de cada elemento se define en el metodo crearFila.
export function crearFilas(pokemons, idsSeleccionados, manejarSeleccion){
  const filas = [];
  for (const ficha of pokemons) {
    filas.push(crearFila(ficha, idsSeleccionados, manejarSeleccion));
  }
  return filas;
}

function obtenerTipos(pokemons) {
  const tipos = new Set();
  for (const ficha of pokemons) {
    for (const tipo of ficha.tipos) {
      tipos.add(tipo);
    }
  }
  return Array.from(tipos).sort();
}

export function crearOpcionesTipo(pokemons) {
  const opciones = [];
  for (const tipo of obtenerTipos(pokemons)) {
    opciones.push(<option key={tipo} value={tipo}>{tipo}</option>);
  }
  return opciones;
}

function crearTarjeta(pokemon, idsSeleccionados, manejarSeleccion) {
    const seleccionado = idsSeleccionados.includes(pokemon.id);
    return (
        <article key={pokemon.id} className={'tarjeta-pokemon' + (seleccionado ? ' pokemon-seleccionado' : '')}>
            <div className="tarjeta-cabecera">
                <span className="numero-pokemon">#{String(pokemon.id).padStart(3, '0')}</span>
                <input
                    type="checkbox"
                    aria-label={'Seleccionar a ' + pokemon.nombre}
                    id={'seleccion-' + pokemon.id}
                    data-pokemon-id={pokemon.id}
                    checked={seleccionado}
                    onChange={manejarSeleccion}
                />
            </div>
            <img
                className="imagen-pokemon"
                src={'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + pokemon.id + '.png'}
                alt={pokemon.nombre}
            />
            <h2>{pokemon.nombre}</h2>
            <p className="tipos-pokemon">{pokemon.tipos.join(', ')}</p>
            <div className="datos-pokemon">
                <div>
                    <span>Altura</span>
                    <strong>{String(pokemon.altura).replace('.', ',')} m</strong>
                </div>
                <div>
                    <span>Peso</span>
                    <strong>{String(pokemon.peso).replace('.', ',')} kg</strong>
                </div>
            </div>
            <a className="boton-detalle" href={'/detalle?id=' + pokemon.id}>
                Ver detalle
            </a>
        </article>
    );
}

export function crearTarjetas(pokemons, idsSeleccionados, manejarSeleccion) {
    const tarjetas = [];
    for (const pokemon of pokemons) {
        tarjetas.push(crearTarjeta(pokemon, idsSeleccionados, manejarSeleccion));
    }
    return tarjetas;
}

export function crearTabla(pokemons, idsSeleccionados, manejarSeleccion) {
    const filas = crearFilas(pokemons, idsSeleccionados, manejarSeleccion);

    return (
        <table>
            <thead>
            <tr>
                <th scope="col">Seleccionar</th>
                <th scope="col">Nombre</th>
                <th scope="col">Tipos</th>
                <th scope="col">Altura</th>
                <th scope="col">Peso</th>
                <th scope="col">Acciones</th>
            </tr>
            </thead>
            <tbody id="filas-pokemon">
            {filas}
            </tbody>
        </table>
    );
}