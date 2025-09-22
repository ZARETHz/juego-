const jugador1 = { nombre: 'Steve', vida: 100, cooldown: 0 };
const jugador2 = { nombre: 'Alex', vida: 100, cooldown: 0 };
let turno = 1; // 1 = jugador1, 2 = jugador2
const logDiv = document.getElementById('log');

function actualizarEstado() {
  document.getElementById('vida1').textContent = jugador1.vida;
  document.getElementById('vida2').textContent = jugador2.vida;
  document.getElementById('turno').textContent = `Turno de: ${turno === 1 ? jugador1.nombre : jugador2.nombre}`;
}

function log(texto) {
  logDiv.innerHTML = `<p>> ${texto}</p>` + logDiv.innerHTML;
}

function accion(tipo) {
  const actual = turno === 1 ? jugador1 : jugador2;
  const enemigo = turno === 1 ? jugador2 : jugador1;

  if (tipo === 'atacar') {
    const daño = Math.floor(Math.random() * 11) + 10; // 10-20
    enemigo.vida -= daño;
    log(`${actual.nombre} ataca a ${enemigo.nombre} causando ${daño} de daño.`);
  }

  else if (tipo === 'curar') {
    const curacion = Math.floor(Math.random() * 11) + 10; // 10-20
    actual.vida += curacion;
    if (actual.vida > 100) actual.vida = 100;
    log(`${actual.nombre} se cura ${curacion} puntos de vida.`);
  }

  else if (tipo === 'especial') {
    if (actual.cooldown > 0) {
      log(`${actual.nombre} aún no puede usar el ataque especial. Cooldown: ${actual.cooldown}`);
      return;
    }
    const daño = Math.floor(Math.random() * 21) + 25; // 25-45
    enemigo.vida -= daño;
    actual.cooldown = 3;
    log(`${actual.nombre} usa ATAQUE ESPECIAL y hace ${daño} de daño a ${enemigo.nombre}.`);
  }

  actual.cooldown = Math.max(actual.cooldown - 1, 0);
  enemigo.cooldown = Math.max(enemigo.cooldown - 1, 0);

  if (jugador1.vida <= 0 || jugador2.vida <= 0) {
    actualizarEstado();
    setTimeout(() => {
      if (jugador1.vida <= 0 && jugador2.vida <= 0) {
        alert("¡Empate! Ambos han caído.");
        log("¡Empate!");
      } else if (jugador1.vida <= 0) {
        alert("Alex ha ganado.");
        log("¡Alex ha ganado!");
      } else {
        alert("Steve ha ganado.");
        log("¡Steve ha ganado!");
      }
    }, 100);
    return;
  }

  turno = turno === 1 ? 2 : 1;
  actualizarEstado();
}

actualizarEstado();
