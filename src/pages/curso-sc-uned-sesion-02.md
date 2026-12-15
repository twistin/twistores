---
layout: layouts/course.njk
permalink: /pages/curso-sc-uned-sesion-02.html
lang: "es"
title: "Sesión 02: Generar material musical — Curso SuperCollider UNED | TWISTORES"
description: "Arrays, funciones, aleatoriedad controlada e iteración en sclang."
kicker: "// curso uned · módulo 1 · sesión 02"
heading: "Sesión 02: Generar material musical"
subtitle: "Arrays, funciones, aleatoriedad controlada e iteración en sclang."
scdFile: "/assets/code/sc/uned/sesion2_codigo_clase.scd"
scdLabel: "sesion2_codigo_clase.scd"
prevUrl: "/pages/curso-sc-uned-sesion-01.html"
prevLabel: "Sesión 01"
nextUrl: "/pages/curso-sc-uned-sesion-03.html"
nextLabel: "Sesión 03: UGens y síntesis"
---

## Arrays, funciones, aleatoriedad e iteración

> **Módulo 1 — Componer con código: introducción a la música algorítmica con SuperCollider**

---

## 🎯 Objetivos de la Sesión

Al finalizar esta sesión, serás capaz de:

- ✅ Crear y manipular arrays como contenedores de material musical
- ✅ Construir funciones reutilizables con argumentos y valores por defecto
- ✅ Usar la aleatoriedad de forma controlada (`rrand`, `exprand`, `scramble`)
- ✅ Recorrer colecciones con `do` y `collect`
- ✅ Construir `~makeNotes`: una función que genera acordes en cualquier tonalidad

---

## 📚 Estructura de la Sesión

### 1. Arrays — 30 min
### 2. Funciones — 30 min
### 3. Aleatoriedad e iteración — 25 min
### 4. Ejercicio musical: `~makeNotes` — 25 min *(en directo con el grupo)*

---

# 1. Arrays y Estructuras de Datos

## 1.1 ¿Qué es un Array?

Un **array** es una **colección ordenada de cosas**.

```supercollider
x = [2, -5, 7, 11];     // Array de números
```

En música, los arrays son ideales para:
- un conjunto de alturas (pitch set)
- valores métricos (duraciones)
- secuencias de parámetros

En lugar de crear 10 variables distintas, las agrupas en un array.

## 1.2 Operaciones básicas

```supercollider
x.size        // → 4 (número de elementos)
x.reverse     // → [11, 7, -5, 2] (invierte orden)
x.scramble    // → mezcla aleatoriamente
x.choose      // → un elemento aleatorio
```

## 1.3 Índices (empiezan en 0)

```supercollider
x[0]           // → 2 (primer elemento)
x[3]           // → 11 (cuarto elemento)
x.at(3)        // equivalente a x[3]
x.first        // → 2
x.last         // → 11
```

## 1.4 Crear arrays rápidamente

### Rangos
```supercollider
(1..10)        // → [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
(1, 3..9)      // → [1, 3, 5, 7, 9] (de 2 en 2)
```

### Array.series
```supercollider
Array.series(8, 60, 2);
// 8 elementos, empieza en 60, incremento de 2
// → [60, 62, 64, 66, 68, 70, 72, 74]
```

### Array.fill
```supercollider
Array.fill(8, { |i| 60 + (i * 2) });
// equivalente al anterior usando una función
```

## 1.5 Los arrays pueden mezclar tipos

```supercollider
x = [2, -5, \foo, nil, false, "bee"];  // Válido en SC
```

## 1.6 Métodos útiles para música

```supercollider
x.keep(4)         // → mantiene los primeros 4 elementos
x.drop(2)         // → descarta los 2 primeros
x.select { |n| n > 0 }   // → solo los positivos
x.reject { |n| n > 0 }   // → solo los no-positivos
x.mirror          // → [1,2,3,4,3,2,1] (espejo)
x.rotate(1)       // → rota los elementos
x + 3             // → suma 3 a cada elemento
```

---

# 2. Funciones

## 2.1 ¿Qué es una función?

Una **función** es una **unidad reutilizable de código**: la encapsulas una vez y la ejecutas cuando y donde quieras.

```supercollider
x = {
    var num;
    num = 8;
    num = num.squared;
    num = num - 1;
};  // → devuelve "Function" (aún no se ejecuta)
```

### Ejecutar la función

```supercollider
x.value;    // → 63
x.();       // atajo equivalente
```

## 2.2 Funciones con argumentos

```supercollider
x = { |num|
    num = num.squared;
    num = num - 1;
};

x.value(6);    // → 35
x.(6);         // atajo equivalente
```

### Valores por defecto

```supercollider
x = { |num = 0|
    num = num.squared;
    num = num - 1;
};

x.();      // → -1 (usa valor por defecto 0)
x.(5);     // → 24
```

## 2.3 Dos sintaxis para argumentos

```supercollider
{ |num| ... }       // Forma 1: pipes (más común)
{ arg num; ... }    // Forma 2: palabra reservada arg
```

Ambas son equivalentes. Usa la que te resulte más legible.

## 2.4 Cuándo usar una función

> *Si te descubres copiando y pegando el mismo código una y otra vez… para y escribe una función.*

---

# 3. Aleatoriedad e Iteración

## 3.1 `rrand` — aleatorio uniforme

```supercollider
rrand(1, 10);        // entero entre 1 y 10
rrand(0.1, 0.9);     // float entre 0.1 y 0.9
```

## 3.2 `exprand` — aleatorio exponencial

```supercollider
exprand(100, 800);   // más probable cerca de 100
```

Útil para frecuencias y amplitudes, porque el oído percibe de forma logarítmica.

## 3.3 Trampa con `dup`

```supercollider
rrand(1, 10).dup(8)     // ❌ repite UN número 8 veces
{ rrand(1, 10) }.dup(8) // ✅ genera 8 números distintos
```

## 3.4 `do` — iterar sin devolver

```supercollider
[60, 62, 64, 67].do { |nota, i|
    ("Nota " ++ i ++ ": " ++ nota).postln;
};
```

## 3.5 `collect` — iterar y transformar

```supercollider
[0, 2, 4, 5, 7, 9, 11].collect { |item|
    item + rrand(0, 1)    // transpone cada nota un semitono aleatorio
};
```

A diferencia de `do`, `collect` **devuelve un nuevo array** con los resultados.

---

# 4. Ejercicio Musical: `~makeNotes`

Vamos a construir juntos una función que genera un conjunto de notas diatónicas en cualquier tonalidad.

## Diseño antes de programar

- **Entrada:** `root` (raíz en semitonos, 0 = Do), `numNotes` (cuántas notas queremos)
- **Salida:** array de notas MIDI

## Implementación

```supercollider
(
~makeNotes = { |root = 0, numNotes = 4|
    var scale, notes;

    // Escala mayor en semitonos desde la tónica
    scale = [0, 2, 4, 5, 7, 9, 11];

    // Transponer a la raíz elegida
    scale = scale + root;

    // Mezclar y quedarnos con numNotes notas
    notes = scale.scramble.keep(numNotes);

    notes;
};
)
```

## Usos

```supercollider
~makeNotes.();           // Do mayor, 4 notas
~makeNotes.(5, 6);       // Fa mayor, 6 notas
~makeNotes.(3, 3);       // Mi♭ mayor, 3 notas
~makeNotes.(9, 5);       // La mayor, 5 notas
```

## Convertir a nombres de nota

```supercollider
~makeNotes.(0, 4).collect { |n| n.midiname };
```

---

# 5. Errores Comunes

## Error 1: `dup` con aleatoriedad

```supercollider
rrand(1, 10).dup(8)     // ❌ 8 copias del mismo número
{ rrand(1, 10) }.dup(8) // ✅ 8 números distintos
```

## Error 2: calcular vs. guardar

```supercollider
z.scramble.keep(4);     // calcula pero NO guarda
z = z.scramble.keep(4); // ✅ guarda el resultado en z
```

## Error 3: `collect` vs. `do`

```supercollider
x.do { |n| n * 2 }      // procesa pero no devuelve nada útil
x.collect { |n| n * 2 } // ✅ devuelve nuevo array
```

---

# 6. Ejercicios

## Ejercicio 1: Escala y transposición

1. Crea un array con la escala menor armónica: `[0, 2, 3, 5, 7, 8, 11]`
2. Transpónla a Sol (7 semitonos)
3. Mezcla el resultado con `scramble`
4. Guarda las primeras 5 notas

## Ejercicio 2: Función de transposición aleatoria

Escribe una función `~transponeRand` que:
1. Reciba un array de notas y un rango máximo de transposición
2. Transponga cada nota un número aleatorio de semitonos dentro de ese rango
3. Devuelva el nuevo array

## Ejercicio 3: Extiende `~makeNotes`

Modifica `~makeNotes` para que:
1. Acepte un tercer argumento `octave` (por defecto 0)
2. Sume `octave * 12` a cada nota antes de devolverla
3. Prueba: `~makeNotes.(0, 4, 1)` — Do mayor, 4 notas, una octava arriba

## Ejercicio 4: Colección de acordes

Usa `Array.fill` y `~makeNotes` para generar 4 acordes distintos en tonalidades diferentes.

---

# 7. Próxima Sesión

En la **Sesión 3** arrancamos el servidor de audio y conectamos todo lo que hemos aprendido con sonido real:

- El servidor de audio y cómo gestionarlo
- **UGens** — los generadores de sonido de SuperCollider
- Envolventes y control de amplitud
- Primeras síntesis: osciladores, ruido, filtros

---

## 📝 Recursos

- [Documentación oficial de SuperCollider](https://doc.sccode.org/)
- Cheatsheet de Arrays (en los materiales del curso)
- [SC-Forum](https://scsynth.org/)

---

**Arrays + funciones + aleatoriedad = material musical infinito** 🎲

*Módulo 1 · Sesión 2 de 3 — Componer con código*


---

## Código completo de la clase (`sesion2_codigo_clase.scd`)

```supercollider
/* =========================================================
   SuperCollider — Código de Sesión 2
   Módulo 1: Componer con código
   Sesión 2: Generar material musical
   =========================================================

   INSTRUCCIONES:
   - Evalúa cada bloque por separado (Cmd/Ctrl + Enter)
   - El servidor NO necesita estar arrancado para esta sesión
   - Todo es cálculo en el lenguaje — sin sonido todavía

*/

/* ---------------------------------------------------------
   1. ARRAYS — colecciones ordenadas
   --------------------------------------------------------- */

// Crear arrays
x = [2, -5, 7, 11];
x = [60, 62, 64, 65, 67, 69, 71];   // escala de Do mayor en MIDI

// Operaciones básicas
x.size;       // → número de elementos
x.reverse;    // → orden invertido
x.scramble;   // → mezcla aleatoria
x.choose;     // → un elemento aleatorio
x.sort;       // → ordenado de menor a mayor

// Acceso por índice (empiezan en 0)
x[0];         // primer elemento
x[3];         // cuarto elemento
x.first;      // primer elemento
x.last;       // último elemento

// Crear arrays de forma rápida
(1..10);                      // → [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
(0, 2..10);                   // → [0, 2, 4, 6, 8, 10] (de 2 en 2)
Array.series(8, 60, 2);       // → [60, 62, 64, 66, 68, 70, 72, 74]
Array.fill(8, { rrand(60, 80) }); // → 8 números aleatorios entre 60 y 80

/* ---------------------------------------------------------
   2. OPERACIONES MUSICALES CON ARRAYS
   --------------------------------------------------------- */

// Transposición (suma a todos los elementos)
~escala = [0, 2, 4, 5, 7, 9, 11];
~escala + 60;    // → trasposición a Do4 en MIDI
~escala + 62;    // → trasposición a Re4

// Seleccionar y filtrar
~escala.keep(4);              // → primeros 4 elementos
~escala.drop(3);              // → descarta los 3 primeros
~escala.select { |n| n > 4 }; // → solo los mayores que 4
~escala.reject { |n| n > 4 }; // → solo los menores o iguales a 4

// Métodos musicales especiales
~escala.mirror;               // → espejo: [0,2,4,5,7,9,11,9,7,5,4,2,0]
~escala.rotate(2);            // → rota 2 posiciones
~escala.scramble.keep(4);     // → 4 notas aleatorias de la escala

/* ---------------------------------------------------------
   3. FUNCIONES
   --------------------------------------------------------- */

// Función básica (sin argumentos)
(
f = {
    var num;
    num = 8;
    num = num.squared;
    num = num - 1;
};
)

f.value;    // → 63
f.();       // atajo equivalente

// Función con argumento
(
f = { |num|
    num.squared - 1
};
)

f.(5);     // → 24
f.(10);    // → 99

// Función con valor por defecto
(
f = { |num = 0|
    num.squared - 1
};
)

f.();      // → -1 (usa valor por defecto)
f.(4);     // → 15

// Función con múltiples argumentos
(
f = { |base = 60, semitono = 0|
    base + semitono
};
)

f.();          // → 60 (Do4)
f.(60, 4);     // → 64 (Mi4)
f.(62, 7);     // → 69 (La4)

/* ---------------------------------------------------------
   4. ALEATORIEDAD
   --------------------------------------------------------- */

// Uniforme — igual probabilidad para todos los valores
rrand(1, 10);        // entero entre 1 y 10
rrand(0.0, 1.0);     // float entre 0 y 1

// Exponencial — más probable cerca del mínimo
exprand(100, 800);   // útil para frecuencias (oído logarítmico)
exprand(0.01, 0.5);  // útil para amplitudes

// Trampa clásica con dup
rrand(1,10).dup(5);         // ❌ un número repetido 5 veces
{ rrand(1,10) }.dup(5);     // ✅ 5 números distintos

// Array.fill con aleatoriedad
Array.fill(8, { rrand(60, 84) });    // 8 notas MIDI aleatorias
Array.fill(8, { exprand(0.1, 0.5) }); // 8 amplitudes aleatorias

/* ---------------------------------------------------------
   5. ITERACIÓN
   --------------------------------------------------------- */

// do — ejecutar algo por cada elemento
[60, 62, 64, 67].do { |nota, indice|
    ("Nota " ++ indice ++ ": " ++ nota).postln;
};

// collect — transformar y devolver nuevo array
~escala = [0, 2, 4, 5, 7, 9, 11];

// Transponer irregularmente (cada nota diferente offset)
~transpuesta = ~escala.collect { |item|
    item + rrand(0, 2)
};
~transpuesta.postln;

// Convertir semitonos a frecuencias Hz
~freqs = ~escala.collect { |item|
    (item + 60).midicps   // MIDI a Hz
};
~freqs.postln;

/* ---------------------------------------------------------
   6. EJERCICIO MUSICAL: makeNotes
   --------------------------------------------------------- */

// Versión básica
(
~makeNotes = { |root = 0, numNotes = 4|
    var scale, notes;
    scale = [0, 2, 4, 5, 7, 9, 11];  // escala mayor
    scale = scale + root;              // transposición
    notes = scale.scramble.keep(numNotes); // mezcla y recorta
    notes;
};
)

// Uso
~makeNotes.();         // Do mayor, 4 notas (semitonos 0-11)
~makeNotes.(5, 6);     // Fa mayor, 6 notas
~makeNotes.(3, 3);     // Mi♭ mayor, 3 notas
~makeNotes.(9, 5);     // La mayor, 5 notas

// Convertir a notas MIDI absolutas (octava 4)
~makeNotes.(0, 4) + 60;
~makeNotes.(0, 4).collect { |n| (n + 60).midiname };  // nombres de notas

/* ---------------------------------------------------------
   7. VARIACIONES DE makeNotes
   --------------------------------------------------------- */

// Con octava configurable
(
~makeNotes2 = { |root = 60, numNotes = 4|
    var scale, notes;
    scale = [0, 2, 4, 5, 7, 9, 11];
    notes = Array.fill(numNotes, { root + scale.choose });
    notes;
};
)

~makeNotes2.(60, 4);    // Do mayor
~makeNotes2.(69, 6);    // La mayor

// Versión para escala menor natural
(
~makeMinor = { |root = 60, numNotes = 4|
    var scale;
    scale = [0, 2, 3, 5, 7, 8, 10];  // menor natural
    Array.fill(numNotes, { root + scale.choose });
};
)

~makeMinor.(60, 4);
```


---

## Tarea práctica — Sesión 02

## Generar material musical

> **Módulo 1 — Componer con código: introducción a la música algorítmica con SuperCollider**

---

### Ejercicio 1 — Generador de escalas

Escribe una función `~hacerEscala` que:

1. Reciba dos argumentos: `root` (raíz en MIDI, por defecto `60`) y `tipo` (por defecto `\mayor`)
2. Si `tipo` es `\mayor`, use la escala `[0, 2, 4, 5, 7, 9, 11]`
3. Si `tipo` es `\menor`, use la escala `[0, 2, 3, 5, 7, 8, 10]`
4. Devuelva la escala transpuesta a la raíz indicada

*Pista: usa `if(condición, { ... }, { ... })` para la lógica condicional.*

Prueba:
```supercollider
~hacerEscala.(60, \mayor);   // Do mayor
~hacerEscala.(69, \menor);   // La menor
~hacerEscala.(62, \mayor);   // Re mayor
```

---

### Ejercicio 2 — Material rítmico aleatorio

Escribe una función `~makeRhythm` que:

1. Reciba un argumento `numNotas` (por defecto `8`)
2. Use `Array.fill` para crear un array de duraciones aleatorias
3. Las duraciones deben ser solo `0.25`, `0.5` o `1` (corchea, negra, redonda)
4. Devuelva el array

*Pista: crea un array con las opciones `[0.25, 0.5, 1]` y usa `.choose` dentro de `Array.fill`.*

---

### Ejercicio 3 — Transposición colectiva

Dado este array de notas:
```supercollider
~melodia = [60, 62, 64, 65, 67, 69, 71, 72];
```

Usa `collect` para:
1. Transponer cada nota un semitono aleatorio entre -2 y +2
2. Guardar el resultado en `~melodiaVariada`
3. Compara los dos arrays con `.postln`

¿El resultado cambia cada vez que lo evalúas? ¿Por qué?

---

### Desafío opcional — makeChord

Crea una función `~makeChord` que genere un acorde de N notas a partir de los intervalos de una tríada mayor (`[0, 4, 7]`). La función debe:
- Aceptar `root` (raíz en MIDI) y `voicings` (número de voces, por defecto 3)
- Distribuir las voces por octavas si `voicings > 3`

**Tiempo estimado:** 45-60 minutos

---

*Módulo 1 · Tarea Sesión 2 — Componer con código*
