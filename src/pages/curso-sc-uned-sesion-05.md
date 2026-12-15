---
layout: layouts/course.njk
permalink: /pages/curso-sc-uned-sesion-05.html
lang: "es"
title: "Sesión 05: Secuenciación con Patterns — Curso SuperCollider UNED | TWISTORES"
description: "Routine, TempoClock y el sistema de Patterns (Pbind, Pseq, Prand, Pwhite)."
kicker: "// curso uned · módulo 2 · sesión 05"
heading: "Sesión 05: Secuenciación con Patterns"
subtitle: "Routine, TempoClock y el sistema de Patterns (Pbind, Pseq, Prand, Pwhite)."
scdFile: "/assets/code/sc/uned/sesion5_codigo_clase.scd"
scdLabel: "sesion5_codigo_clase.scd"
prevUrl: "/pages/curso-sc-uned-sesion-04.html"
prevLabel: "Sesión 04"
nextUrl: "/pages/curso-sc-uned-sesion-06.html"
nextLabel: "Sesión 06: Live coding"
---

## Routine, TempoClock y el sistema de Patterns

> **Módulo 2 — Música en tiempo real: síntesis, Patterns y live coding con SuperCollider**

---

## 🎯 Objetivos de la Sesión

Al finalizar esta sesión, serás capaz de:

- ✅ Crear secuencias temporales con `Routine` y `wait`
- ✅ Gestionar el tempo con `TempoClock` y cambiar BPM en tiempo real
- ✅ Sincronizar varios procesos con cuantización (`quant`)
- ✅ Usar `Pbind` como motor musical principal
- ✅ Aplicar los patterns más comunes: `Pseq`, `Prand`, `Pxrand`, `Pseries`
- ✅ Construir secuencias rítmicas y melódicas de complejidad creciente

---

## 📚 Estructura de la Sesión

### 1. Routine — secuenciación paso a paso — 25 min
### 2. TempoClock y cuantización — 15 min
### 3. De Routine a Patterns — 10 min
### 4. Pbind y los Value Patterns — 30 min *(núcleo de la sesión)*
### 5. Ejercicios — 20 min

---

# 1. Routine — secuenciación paso a paso

## 1.1 ¿Qué es una Routine?

Una `Routine` es una función que puede **pausarse y reanudarse**, recordando exactamente dónde se quedó. Esto permite espaciar eventos en el tiempo.

```supercollider
// Routine básica
r = Routine({
    "Primer evento".postln;
    1.wait;                    // espera 1 beat
    "Segundo evento".postln;
    2.wait;                    // espera 2 beats
    "Tercer evento".postln;
});

r.play;    // ejecuta automáticamente, respetando los tiempos
```

## 1.2 Routine con sonido

```supercollider
// Asegúrate de tener el SynthDef \perc del handout anterior cargado
(
r = Routine({
    inf.do {
        Synth(\perc, [\freq, [60, 64, 67, 72].choose.midicps]);
        0.5.wait;
    };
}).play;
)

r.stop;    // detener
```

> ⚠️ **Regla de oro:** si escribes `inf.do` o `loop`, **añade inmediatamente un `wait`**. Sin él, SuperCollider intentará crear infinitos synths y se bloqueará.

## 1.3 Routine en modo manual

Útil para depurar o controlar la secuencia paso a paso:

```supercollider
r = Routine({
    3.do { |i|
        i.postln;
        1.yield;    // yield devuelve el control (como wait, pero para modo manual)
    };
});

r.next;    // ejecuta hasta el primer yield → imprime 0
r.next;    // ejecuta hasta el siguiente → imprime 1
r.next;    // → imprime 2
r.next;    // → nil (la routine ha terminado)
```

## 1.4 Atajo: `.r`

```supercollider
// En lugar de Routine({ ... }), puedes escribir:
r = { 3.do { |i| i.postln; 1.wait } }.r;
r.play;
```

---

# 2. TempoClock y cuantización

## 2.1 TempoClock

Por defecto, 1 `wait` = 1 beat = 1 segundo (60 BPM). Cambia esto con `TempoClock`:

```supercollider
// Crear un clock a 120 BPM
t = TempoClock.new(120/60);   // beats por segundo, no por minuto

// Cambiar el tempo en tiempo real (mientras la música suena)
t.tempo = 90/60;   // 90 BPM
t.tempo = 140/60;  // 140 BPM

// Usar el clock en una routine
r = Routine({
    inf.do {
        Synth(\perc, [\freq, 440]);
        1.wait;
    };
}).play(t);   // ← pasa el clock como argumento
```

## 2.2 Cuantización

Sincroniza el inicio de una routine al próximo beat o compás:

```supercollider
// Empezar en el próximo beat
r.play(t, quant: 1);

// Empezar en el próximo compás de 4 beats
r.play(t, quant: 4);

// Empezar con medio beat de adelanto (pickup)
r.play(t, quant: [4, -0.5]);
```

## 2.3 Sincronizar varios procesos

```supercollider
t = TempoClock(120/60);

// Dos rutinas sincronizadas al mismo clock
r1 = Routine({
    inf.do { Synth(\perc, [\freq, 440]); 1.wait }
}).play(t, quant: 4);

r2 = Routine({
    inf.do { Synth(\perc, [\freq, 880]); 0.5.wait }
}).play(t, quant: 4);

// Detener ambas
r1.stop; r2.stop;
```

---

# 3. De Routine a Patterns

Una `Routine` con sonido puede volverse verbosa:

```supercollider
// Routine: muchas líneas para algo simple
Routine({
    [\do, \re, \mi, \fa].do { |nota|
        Synth(\perc, [\freq, nota.asMIDI.midicps]);
        0.5.wait;
    };
}).play;
```

Los **Patterns** expresan lo mismo con mucho menos código — y con más potencia:

```supercollider
// Pattern equivalente: 2 líneas
Pbind(
    \midinote, Pseq([60, 62, 64, 65], inf),
    \dur, 0.5
).play;
```

> Los Patterns son como una **partitura**: describen qué va a pasar pero no producen sonido por sí solos. `Pbind` es quien los convierte en sonido.

---

# 4. Pbind y los Value Patterns

## 4.1 `Pbind` — el motor musical

`Pbind` define un evento musical como pares **clave → valor**:

```supercollider
(
Pbind(
    \instrument, \perc,       // qué SynthDef usar
    \freq,       440,          // frecuencia (Hz)
    \dur,        0.5,          // duración entre eventos (beats)
    \amp,        0.1           // amplitud
).play;
)
```

## 4.2 Event keys esenciales

| Clave | Significado | Ejemplo |
|-------|-------------|---------|
| `\instrument` | SynthDef a usar | `\perc`, `\default` |
| `\freq` | Frecuencia en Hz | `440` |
| `\midinote` | Nota MIDI (0-127) | `60` |
| `\degree` | Grado de escala | `0`, `2`, `4` |
| `\dur` | Duración entre notas (beats) | `0.5` |
| `\amp` | Amplitud | `0.1` |
| `\pan` | Panorámica (-1 a 1) | `0` |
| `\legato` | Proporción nota/silencio | `0.8` |

## 4.3 Value Patterns — generar valores en el tiempo

### `Pseq` — secuencia ordenada

```supercollider
Pbind(
    \midinote, Pseq([60, 62, 64, 67], inf),   // Do Re Mi Sol, en bucle
    \dur,      0.25
).play;
```

### `Prand` — aleatorio con repetición

```supercollider
Pbind(
    \midinote, Prand([60, 62, 64, 67], inf),   // aleatorio
    \dur,      0.25
).play;
```

### `Pxrand` — aleatorio sin repetir consecutivos

```supercollider
Pbind(
    \midinote, Pxrand([60, 62, 64, 67], inf),
    \dur,      0.25
).play;
```

### `Pseries` — serie aritmética

```supercollider
Pbind(
    \midinote, Pseries(60, 1, 12),   // 60, 61, 62... hasta 12 pasos
    \dur,      0.2
).play;
```

### `Pdup` — repetir un valor N veces

```supercollider
Pbind(
    \midinote, Pseq([60, 64, 67], inf),
    \dur,      Pdup(4, Prand([0.25, 0.5], inf))   // repite la duración 4 veces
).play;
```

## 4.4 Patterns en todos los parámetros

Cada clave de `Pbind` puede recibir un pattern independiente:

```supercollider
(
p = Pbind(
    \instrument, \perc,
    \midinote,   Pseq([60, 62, 64, 67, 69], inf),
    \dur,        Prand([0.25, 0.25, 0.5, 1], inf),
    \amp,        Pseq([0.2, 0.1, 0.1, 0.15], inf),
    \pan,        Prand([-0.8, -0.3, 0, 0.3, 0.8], inf)
).play;
)

p.stop;
```

## 4.5 Combinaciones matemáticas

```supercollider
// Transponer un Pseq sumando un Pattern
Pbind(
    \midinote, Pseq([60, 62, 64], inf) + Prand([0, 12, -12], inf),
    \dur,      0.25
).play;
```

## 4.6 Patterns anidados

```supercollider
Pbind(
    \midinote, Pseq([
        Pseq([60, 62, 64], 1),    // frase A (3 notas)
        Pseq([67, 69, 72], 1)     // frase B (3 notas)
    ], inf),
    \dur, 0.25
).play;
```

## 4.7 Control: play, stop y TempoClock

```supercollider
t = TempoClock(120/60);

// Guardar la referencia para poder detenerlo
p = Pbind(
    \midinote, Pseq([60, 62, 64, 67], inf),
    \dur, 0.5
).play(t);

p.stop;    // detener

// Volver a empezar
p = p.play(t);
```

---

# 5. Errores comunes

## Error 1: Routine sin wait

```supercollider
// ❌ PELIGROSO — bloquea SuperCollider
Routine({ inf.do { Synth(\perc) } }).play;

// ✅ Siempre añade wait
Routine({ inf.do { Synth(\perc); 0.5.wait } }).play;
```

## Error 2: Olvidar guardar la referencia de Pbind

```supercollider
// ❌ No puedes detenerlo después
Pbind(\midinote, Pseq([60,62,64], inf), \dur, 0.5).play;

// ✅ Guarda la referencia
p = Pbind(\midinote, Pseq([60,62,64], inf), \dur, 0.5).play;
p.stop;   // ahora sí puedes detenerlo
```

## Error 3: Confundir duración de nota y duración entre notas

```supercollider
// \dur es el tiempo hasta el SIGUIENTE evento
// \sustain es la duración real del sonido (por defecto: \dur * \legato)
// \legato por defecto ≈ 0.8
```

---

# 6. Ejercicios

## Ejercicio 1: Canon simple

Crea dos `Pbind` con la misma melodía (`Pseq([60, 62, 64, 65, 67], inf)`) pero con `\dur` distintos (0.25 y 0.375). Arráncalos con el mismo `TempoClock` y cuantización de 4 beats.

## Ejercicio 2: Ritmo irregular

Diseña un `Pbind` que suene como un patrón de batería usando solo frecuencias fijas y duraciones variables (`Pseq` de duraciones que sumen un compás de 4 beats).

## Ejercicio 3: Melodía con aleatoriedad controlada

Construye un `Pbind` donde:
- La melodía sea `Prand` de una escala pentatónica: `[60, 62, 64, 67, 69]`
- Las duraciones alteren entre negra (0.5) y corchea (0.25) con `Prand`
- La amplitud varíe suavemente con `Pseq([0.05, 0.1, 0.15, 0.1], inf)`

## Ejercicio 4: Dos voces

Crea dos `Pbind` simultáneos:
- Voz 1: melodía grave (notas MIDI 36-48), duraciones largas
- Voz 2: melodía aguda (notas MIDI 72-84), duraciones cortas
- Ambos usando el mismo `TempoClock` a 100 BPM

---

# 7. Próxima y última Sesión

En la **Sesión 6** damos el salto al **live coding**: código que se reescribe mientras suena.

- `NodeProxy` y `Ndef` — sonido modificable en tiempo real
- Filosofía del live coding (TOPLAP, Algorave)
- Sesión práctica en directo
- Presentación del proyecto final

---

## 📝 Recursos

- [Guía oficial de Patterns en SC](https://doc.sccode.org/Tutorials/Streams-Patterns-Events1.html)
- Cheatsheet de Patterns (en los materiales del curso)
- [Documentación de Pbind](https://doc.sccode.org/Classes/Pbind.html)

---

**Los Patterns son la partitura. Pbind es el intérprete.** 🎼

*Módulo 2 · Sesión 5 de 3 — Música en tiempo real*


---

## Código completo de la clase (`sesion5_codigo_clase.scd`)

```supercollider
/* =========================================================
   SuperCollider — Código de Sesión 5
   Módulo 2: Música en tiempo real
   Sesión 5: Secuenciación con Patterns
   =========================================================

   INSTRUCCIONES:
   - Evalúa primero s.boot y los SynthDefs del bloque 0
   - Para cada Pbind, guarda la referencia (p = ...) para poder pararlo
   - Usa Cmd/Ctrl + . si algo va mal

*/

/* ---------------------------------------------------------
   0. SETUP: servidor + SynthDefs
   --------------------------------------------------------- */

s.boot;

// SynthDef de nota con envolvente (necesario para los Patterns)
SynthDef(\nota, {
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.1);
    var pan   = \pan.kr(0);
    var atk   = \atk.kr(0.01);
    var rel   = \rel.kr(0.3);
    var env   = EnvGen.kr(Env.perc(atk, rel), doneAction: 2);
    var sig   = SinOsc.ar(freq) * env * amp;
    Out.ar(0, Pan2.ar(sig, pan));
}).add;

// SynthDef de batería básica (del código de Sesión 4)
SynthDef(\kick, {
    var freq = EnvGen.kr(Env([150, 60], [0.15], \exp));
    var env  = EnvGen.kr(Env.perc(0.001, 0.4), doneAction: 2);
    Out.ar(0, (SinOsc.ar(freq) * env * 0.5) ! 2);
}).add;

SynthDef(\hihat, {
    var env = EnvGen.kr(Env.perc(0.001, 0.06), doneAction: 2);
    Out.ar(0, (HPF.ar(WhiteNoise.ar, 8000) * env * 0.15) ! 2);
}).add;

/* ---------------------------------------------------------
   1. ROUTINE — secuenciación paso a paso
   --------------------------------------------------------- */

// Routine básica
r = Routine({
    "Momento 1".postln;
    1.wait;
    "Momento 2".postln;
    2.wait;
    "Momento 3".postln;
});

r.play;

// Routine con sonido (necesita SynthDef \nota)
(
r = Routine({
    var notas = [60, 62, 64, 65, 67];
    notas.do { |nota|
        Synth(\nota, [\freq, nota.midicps]);
        0.4.wait;
    };
}).play;
)

// Routine infinita — SIEMPRE con wait
(
r = Routine({
    inf.do {
        Synth(\nota, [\freq, [60,62,64,67].choose.midicps]);
        0.25.wait;
    };
}).play;
)

r.stop;

/* ---------------------------------------------------------
   2. TEMPOCLOCK
   --------------------------------------------------------- */

t = TempoClock.new(120/60);    // 120 BPM

(
r = Routine({
    inf.do {
        Synth(\nota, [\freq, [60,64,67].choose.midicps]);
        1.wait;    // 1 beat a 120BPM = 0.5 segundos
    };
}).play(t);
)

t.tempo = 160/60;   // cambiar en tiempo real a 160 BPM
t.tempo = 80/60;    // más lento
r.stop;

/* ---------------------------------------------------------
   3. CUANTIZACIÓN — sincronizar múltiples procesos
   --------------------------------------------------------- */

t = TempoClock(120/60);

(
// Arrancan en el próximo compás de 4 beats
r1 = Routine({
    inf.do {
        Synth(\kick);
        1.wait;
    };
}).play(t, quant: 4);

r2 = Routine({
    inf.do {
        Synth(\hihat);
        0.5.wait;
    };
}).play(t, quant: 4);

r3 = Routine({
    inf.do {
        Synth(\nota, [\freq, [60,64,67,71].choose.midicps]);
        Prand([0.25, 0.5, 1], 1).asStream.next.wait;
    };
}).play(t, quant: 4);
)

r1.stop; r2.stop; r3.stop;

/* ---------------------------------------------------------
   4. PBIND — el motor musical
   --------------------------------------------------------- */

// Pbind básico con instrumento default
(
p = Pbind(
    \freq, 440,
    \dur,  0.5
).play;
)
p.stop;

// Pbind con SynthDef propio
(
p = Pbind(
    \instrument, \nota,
    \freq,       440,
    \amp,        0.1,
    \dur,        0.5
).play;
)
p.stop;

/* ---------------------------------------------------------
   5. VALUE PATTERNS
   --------------------------------------------------------- */

// Pseq — secuencia ordenada
(
p = Pbind(
    \instrument, \nota,
    \midinote,   Pseq([60, 62, 64, 65, 67, 69, 71, 72], inf),
    \dur,        0.25
).play;
)
p.stop;

// Prand — aleatorio
(
p = Pbind(
    \instrument, \nota,
    \midinote,   Prand([60, 62, 64, 67, 69], inf),
    \dur,        0.25
).play;
)
p.stop;

// Pxrand — aleatorio sin repetir consecutivos
(
p = Pbind(
    \instrument, \nota,
    \midinote,   Pxrand([60, 62, 64, 67, 69], inf),
    \dur,        0.25
).play;
)
p.stop;

// Pseries — serie aritmética
(
p = Pbind(
    \instrument, \nota,
    \midinote,   Pseries(60, 1, 12),    // 60, 61, 62... 12 pasos
    \dur,        0.2
).play;
)

/* ---------------------------------------------------------
   6. PATTERNS EN TODOS LOS PARÁMETROS
   --------------------------------------------------------- */

(
p = Pbind(
    \instrument, \nota,
    \midinote,   Pseq([60, 62, 64, 67, 69], inf),
    \dur,        Prand([0.125, 0.25, 0.5], inf),
    \amp,        Pseq([0.2, 0.1, 0.1, 0.15, 0.05], inf),
    \pan,        Prand([-0.7, -0.3, 0, 0.3, 0.7], inf),
    \rel,        Prand([0.2, 0.5, 1], inf)
).play;
)
p.stop;

/* ---------------------------------------------------------
   7. COMBINACIONES MATEMÁTICAS
   --------------------------------------------------------- */

// Transposición con Pattern
(
p = Pbind(
    \instrument, \nota,
    \midinote,   Pseq([60, 62, 64], inf) + Prand([0, 12, -12], inf),
    \dur,        0.25
).play;
)
p.stop;

/* ---------------------------------------------------------
   8. PATTERNS ANIDADOS
   --------------------------------------------------------- */

(
p = Pbind(
    \instrument, \nota,
    \midinote, Pseq([
        Pseq([60, 62, 64, 65], 1),   // frase A
        Pseq([67, 69, 71, 72], 1),   // frase B
        Prand([60, 65, 67], 2)       // frase C aleatoria
    ], inf),
    \dur, 0.25
).play;
)
p.stop;

/* ---------------------------------------------------------
   9. DOS VOCES CON TEMPOCLOCK
   --------------------------------------------------------- */

t = TempoClock(100/60);

(
// Voz grave — lenta y estable
p1 = Pbind(
    \instrument, \nota,
    \midinote,   Pseq([36, 38, 40, 43], inf),
    \dur,        1,
    \amp,        0.15,
    \rel,        1.5
).play(t, quant: 4);

// Voz aguda — rápida y aleatoria
p2 = Pbind(
    \instrument, \nota,
    \midinote,   Prand([72, 74, 76, 79, 81], inf),
    \dur,        Prand([0.125, 0.25], inf),
    \amp,        0.08,
    \rel,        0.2
).play(t, quant: 4);
)

p1.stop; p2.stop;

/* ---------------------------------------------------------
   10. BATERÍA CON PATTERNS
   --------------------------------------------------------- */

t = TempoClock(120/60);

(
pKick = Pbind(
    \instrument, \kick,
    \dur,        Pseq([1, 1, 1, 1], inf)
).play(t, quant: 4);

pHihat = Pbind(
    \instrument, \hihat,
    \dur,        0.25
).play(t, quant: 4);

pMel = Pbind(
    \instrument, \nota,
    \midinote,   Prand([60, 62, 64, 67], inf),
    \dur,        Prand([0.25, 0.5, 0.75], inf),
    \amp,        0.08,
    \rel,        0.3
).play(t, quant: 4);
)

pKick.stop;
pHihat.stop;
pMel.stop;
```


---

## Tarea práctica — Sesiones 04 y 05

## SynthDef y Patterns

> **Módulo 2 — Música en tiempo real: síntesis, Patterns y live coding con SuperCollider**

---

> Esta tarea integra los contenidos de la Sesión 4 (SynthDef) y la Sesión 5 (Patterns) en un ejercicio unificado. El objetivo es construir un pequeño sistema musical completo.

---

### Ejercicio 1 — Tu propio instrumento

Diseña un `SynthDef` llamado `\miSonido` que tenga al menos:
- Un oscilador distinto de `SinOsc` (prueba `Saw`, `Pulse`, o una combinación)
- Un filtro con frecuencia de corte como argumento (`RLPF` o `LPF`)
- Una envolvente `Env.perc` con ataque y release como argumentos
- Salida estéreo

Prueba tu instrumento creando 3 instancias de `Synth` con parámetros distintos.

---

### Ejercicio 2 — Secuenciación de tu instrumento

Usa `Pbind` con tu `\miSonido` para crear una secuencia que:
1. Recorra al menos 8 notas distintas en algún orden musical (no tiene que ser una escala convencional)
2. Varíe las duraciones con `Prand` o `Pseq`
3. Varíe la amplitud de nota a nota

Guarda la referencia en `p` para poder pararlo.

---

### Ejercicio 3 — Dos voces

Crea una segunda voz con un `Pbind` distinto que suene simultáneamente con la primera. Las dos voces deben:
- Usar el mismo `TempoClock` a un tempo de tu elección
- Arrancarse con `quant: 4` para que queden sincronizadas
- Sonar complementarias (por ejemplo: una grave y lenta, otra aguda y rápida)

---

### Desafío opcional — Estructura en secciones

Haz que tu secuencia tenga dos secciones distintas usando `Pseq` anidado:
- **Sección A** (8 beats): una frase melódica fija con `Pseq`
- **Sección B** (8 beats): material aleatorio con `Prand`
- Repite A-B tres veces y termina

*Pista: `Pseq([secA, secB], 3)` donde cada sección es ella misma un Pattern.*

**Tiempo estimado:** 60-90 minutos

---

*Módulo 2 · Tarea Sesiones 4 y 5 — Música en tiempo real*
