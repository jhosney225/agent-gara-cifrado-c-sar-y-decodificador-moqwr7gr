```javascript
#!/usr/bin/env node

const readline = require('readline');

// Función para cifrar con Caesar cipher
function cifrarCesar(texto, desplazamiento) {
  return texto
    .split('')
    .map((char) => {
      // Letras mayúsculas
      if (char >= 'A' && char <= 'Z') {
        return String.fromCharCode(((char.charCodeAt(0) - 65 + desplazamiento) % 26) + 65);
      }
      // Letras minúsculas
      if (char >= 'a' && char <= 'z') {
        return String.fromCharCode(((char.charCodeAt(0) - 97 + desplazamiento) % 26) + 97);
      }
      // Números y caracteres especiales no se modifican
      return char;
    })
    .join('');
}

// Función para descifrar (desplazamiento negativo)
function descifrarCesar(texto, desplazamiento) {
  return cifrarCesar(texto, -desplazamiento);
}

// Función para análisis de frecuencia y fuerza bruta
function descifrarPorFuerzaBruta(textoCifrado) {
  console.log('\n=== DESCIFRADO POR FUERZA BRUTA ===\n');
  const resultados = [];

  for (let i = 0; i < 26; i++) {
    const descifrado = descifrarCesar(textoCifrado, i);
    resultados.push({
      desplazamiento: i,
      texto: descifrado,
    });
    if (i <= 5 || i >= 21) {
      console.log(`Desplazamiento ${i}: ${descifrado}`);
    }
  }

  console.log(`... (mostrando primeros 6 y últimos 5 de 26 posibilidades)\n`);
  return resultados;
}

// Menú interactivo
function mostrarMenu() {
  console.log('\n╔════════════════════════════════════╗');
  console.log('║  CIFRADO Y DESCIFRADO CÉSAR       ║');
  console.log('╚════════════════════════════════════╝\n');
  console.log('1. Cifrar un texto');
  console.log('2. Descifrar con desplazamiento conocido');
  console.log('3. Descifrar por fuerza bruta');
  console.log('4. Demo automática');
  console.log('5. Salir\n');
}

// Demo automática
function demoAutomatica() {
  console.log('\n╔════════════════════════════════════╗');
  console.log('║  DEMOSTRACIÓN AUTOMÁTICA          ║');
  console.log('╚════════════════════════════════════╝\n');

  const textoOriginal = 'Hola Mundo 2024';
  const desplazamiento = 3;

  console.log(`Texto original: "${textoOriginal}"`);
  console.log(`Desplazamiento: ${desplazamiento}\n`);

  const textoCifrado = cifrarCesar(textoOriginal, desplazamiento);
  console.log(`Texto cifrado: "${textoCifrado}"\n`);

  const textoDescifrado = descifrarCesar(textoCifrado, desplazamiento);
  console.log(`Texto descifrado: "${textoDescifrado}"\n`);

  console.log('--- Intentando descifrar sin conocer el desplazamiento ---');
  descifrarPorFuerzaBruta(textoCifrado);

  console.log('✓ Demo completada exitosamente\n');
}

// Función principal con interfaz
function iniciar() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  function procesarOpcion() {
    mostrarMenu();

    rl.question('Selecciona una opción (1-5): ', (opcion) => {
      switch (opcion.trim()) {
        case '1': {
          rl.question('Ingresa el texto a cifrar: ', (texto) => {
            rl.question('Ingresa el desplazamiento (0-25): ', (desp) => {
              const desplazamiento = parseInt(desp) % 26;
              if (isNaN(desplazamiento)) {
                console.log('❌ Desplazamiento inválido\n');
              } else {
                const cifrado = cifrarCesar(texto, desplazamiento);
                console.log(`\n✓ Texto cifrado: "${cifrado}"\n`);
              }
              procesarOpcion();
            });
          });
          break;
        }

        case '2': {
          rl.question('Ingresa el texto cifrado: ', (texto) => {
            rl.question('Ingresa el desplazamiento usado (0-25): ', (desp) => {
              const desplazamiento = parseInt(desp) % 26;
              if (isNaN(desplazamiento)) {
                console.log('❌ Desplazamiento inválido\n');
              } else {
                const descifrado = descifrarCesar(texto, desplazamiento);
                console.log(`\n✓ Texto descifrado: "${descifrado}"\n`);
              }
              procesarOpcion();
            });
          });
          break;
        }

        case '3': {
          rl.question('Ingresa el texto cifrado: ', (texto) => {
            descifrarPorFuerzaBruta(texto);
            procesarOpcion();
          });
          break;
        }

        case '4': {
          demoAutomatica();
          procesarOpcion();
          break;
        }

        case