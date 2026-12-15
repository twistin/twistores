---
layout: layouts/course.njk
permalink: /pages/curso-sc-uned-sesion-04.html
lang: "es"
title: "Sesión 04: Instrumentos con SynthDef — Curso SuperCollider UNED | TWISTORES"
description: "De Function.play a instrumentos formales: SynthDef, Synth, envolventes ADSR y control en tiempo real."
kicker: "// curso uned · módulo 2 · sesión 04"
heading: "Sesión 04: Instrumentos con SynthDef"
subtitle: "De Function.play a instrumentos formales: SynthDef, Synth, envolventes ADSR y control en tiempo real."
scdFile: "/assets/code/sc/uned/sesion4_codigo_clase.scd"
scdLabel: "sesion4_codigo_clase.scd"
prevUrl: "/pages/curso-sc-uned-sesion-03.html"
prevLabel: "Sesión 03"
nextUrl: "/pages/curso-sc-uned-sesion-05.html"
nextLabel: "Sesión 05: Patterns"
---

## De Function.play a instrumentos formales

> **Módulo 2 — Música en tiempo real: síntesis, Patterns y live coding con SuperCollider**

---

## 🎯 Objetivos de la Sesión

Al finalizar esta sesión, serás capaz de:

- ✅ Entender qué hace `Function.play` internamente y por qué `SynthDef` es mejor
- ✅ Definir instrumentos con `SynthDef` y crear instancias con `Synth`
- ✅ Controlar parámetros en tiempo real con argumentos tipados
- ✅ Gestionar el ciclo de vida de un synth con `doneAction`, `.free` y `.release`
- ✅ Diseñar envolventes percusivas, re-triggerables y sostenidas (ADSR)
- ✅ Aplicar buenas prácticas: salida estéreo, `Out.ar`, organización del código

---

## 📚 Estructura de la Sesión

### 1. De Function.play a SynthDef — 20 min
### 2. Argumentos tipados y control en tiempo real — 20 min
### 3. Ciclo de vida de un Synth — 15 min
### 4. Envolventes avanzadas — 25 min *(percusiva, re-triggerable, ADSR)*
### 5. Buenas prácticas y ejercicios — 20 min

---

# 1. De `Function.play` a `SynthDef`

## 1.1 ¿Qué hace `Function.play` realmente?

En el Módulo 1 usamos mucho esta forma:

```supercollider
{ SinOsc.ar(440) * 0.1 }.play;
```

Esto funciona, pero es un **atajo**. Internamente, SuperCollider está haciendo todo esto sin que lo veas:

1. Crear un `SynthDef` temporal con nombre aleatorio
2. Enviarlo al servidor
3. Crear un `Synth` (instancia del instrumento)
4. Añadir una envolvente automática de fade-in y fade-out

### El problema del atajo

- No puedes **reutilizar** el instrumento fácilmente
- No puedes crear **múltiples instancias** independientes
- No puedes **sincronizarlo** con otros procesos de forma precisa
- El código queda **acoplado** a la definición

## 1.2 La forma explícita: `SynthDef`

```supercollider
// 1. DEFINIR el instrumento (se envía al servidor)
SynthDef(\tono, {
    var sig;
    sig = SinOsc.ar(440) * 0.1;
    Out.ar(0, sig ! 2);    // salida estéreo por canales 0 y 1
}).add;

// 2. CREAR una instancia (suena)
x = Synth(\tono);

// 3. LIBERAR la instancia (para el sonido)
x.free;
```

> `Out.ar(bus, señal)` — envía la señal al bus de salida. `0` es el canal izquierdo.
> `sig ! 2` — duplica la señal a estéreo (equivalente a `[sig, sig]`).

---

# 2. Argumentos tipados y control en tiempo real

## 2.1 Argumentos dentro de SynthDef

```supercollider
SynthDef(\tono, {
    arg freq = 440, amp = 0.1;
    var sig;
    sig = SinOsc.ar(freq) * amp;
    Out.ar(0, sig ! 2);
}).add;

// Crear con parámetros iniciales
x = Synth(\tono, [\freq, 660, \amp, 0.05]);

// Modificar en tiempo real
x.set(\freq, 880);
x.set(\amp, 0.2);
x.set(\freq, 330, \amp, 0.15);   // varios a la vez

x.free;
```

## 2.2 Argumentos tipados (forma recomendada)

La forma moderna y más flexible usa `\nombre.kr(valorDefecto)`:

```supercollider
SynthDef(\tono, {
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.1);
    var pan   = \pan.kr(0);
    var sig;

    sig = SinOsc.ar(freq) * amp;
    sig = Pan2.ar(sig, pan);     // panorámica estéreo
    Out.ar(0, sig);
}).add;
```

**Ventajas sobre `arg`:**
- Permite expresiones matemáticas como valor por defecto
- Especifica la tasa explícitamente (`.kr`, `.ar`, `.ir`, `.tr`)
- Más legible en SynthDefs complejos

## 2.3 Transiciones suaves con `lag`

```supercollider
SynthDef(\tonoCon Lag, {
    var freq  = \freq.kr(440).lag(1);   // 1 segundo de glissando
    var amp   = \amp.kr(0.1).lag(0.1);
    var sig;
    sig = SinOsc.ar(freq) * amp;
    Out.ar(0, sig ! 2);
}).add;

x = Synth(\tonoConLag);
x.set(\freq, 880);    // glissando suave hacia 880 Hz
x.set(\freq, 220);    // y de vuelta hacia 220 Hz
x.free;
```

---

# 3. Ciclo de vida de un Synth

## 3.1 `doneAction` — liberar el synth al terminar

Sin `doneAction`, un synth con envolvente sigue consumiendo CPU aunque esté en silencio:

```supercollider
SynthDef(\percusion, {
    var env, sig;
    env = EnvGen.kr(Env.perc(0.01, 1), doneAction: 2);  // ← libera al terminar
    sig = SinOsc.ar(440) * env * 0.3;
    Out.ar(0, sig ! 2);
}).add;

Synth(\percusion);   // crea la instancia y se destruye sola al acabar
```

> `doneAction: 2` equivale a `doneAction: Done.freeSelf` — libera el nodo del servidor.

## 3.2 Liberar manualmente

```supercollider
x = Synth(\tono);

x.free;        // libera inmediatamente (puede causar click)
x.release;     // libera con fade-out si hay envolvente con gate
x.release(2);  // fade-out de 2 segundos
```

## 3.3 Ver los synths activos en el servidor

```supercollider
s.plotTree;    // árbol visual de todos los nodos activos
```

---

# 4. Envolventes avanzadas

## 4.1 Envolvente percusiva (ya conocida)

```supercollider
SynthDef(\perc, {
    var env = EnvGen.kr(Env.perc(0.01, 1), doneAction: 2);
    var sig = SinOsc.ar(\freq.kr(440)) * env * 0.3;
    Out.ar(0, sig ! 2);
}).add;

Synth(\perc, [\freq, 440]);
Synth(\perc, [\freq, 660]);
Synth(\perc, [\freq, 880]);
```

## 4.2 Envolvente re-triggerable

Permite volver a disparar la envolvente sin destruir el synth:

```supercollider
SynthDef(\retriggerable, {
    var trig = \trig.tr(1);   // argumento tipo trigger
    var env  = EnvGen.kr(
        Env.perc(0.01, 0.5),
        trigger: trig,
        doneAction: 0   // NO liberar — el synth persiste
    );
    var sig = SinOsc.ar(\freq.kr(440)) * env * 0.3;
    Out.ar(0, sig ! 2);
}).add;

x = Synth(\retriggerable);

// Re-disparar sin crear un nuevo synth
x.set(\trig, 1);    // dispara la envolvente de nuevo
x.set(\freq, 660);
x.set(\trig, 1);    // vuelve a disparar

x.free;
```

> Los argumentos `.tr` (trigger) se activan un ciclo y vuelven a cero solos — perfectos para re-triggers.

## 4.3 Envolvente ADSR (sostenida con gate)

```supercollider
SynthDef(\adsr, {
    var gate = \gate.kr(1);   // 1 = sostenido, 0 = release
    var env  = EnvGen.kr(
        Env.adsr(0.1, 0.2, 0.7, 0.5),
        gate: gate,
        doneAction: 2
    );
    var sig = SinOsc.ar(\freq.kr(440)) * env * 0.3;
    Out.ar(0, sig ! 2);
}).add;

x = Synth(\adsr);        // empieza ataque/decay/sustain
x.set(\gate, 0);         // inicia el release
```

---

# 5. Buenas prácticas

## Plantilla recomendada para SynthDef

```supercollider
SynthDef(\nombreInstrumento, {

    // 1. Argumentos
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.1);
    var pan   = \pan.kr(0);
    var gate  = \gate.kr(1);

    // 2. Envolvente
    var env = EnvGen.kr(
        Env.adsr(0.01, 0.1, 0.8, 0.3),
        gate: gate,
        doneAction: 2
    );

    // 3. Señal
    var sig = SinOsc.ar(freq) * env * amp;

    // 4. Salida
    Out.ar(0, Pan2.ar(sig, pan));

}).add;
```

> Comenta siempre las cuatro secciones: argumentos, envolvente, señal, salida.

---

# 6. Ejercicios

## Ejercicio 1: Primer SynthDef propio

Crea un `SynthDef(\miOscilador, ...)` que use `Saw.ar` en lugar de `SinOsc`. Añade un filtro paso bajo `RLPF` con frecuencia de corte controlable por argumento. Prueba a modificar el filtro en tiempo real con `.set`.

## Ejercicio 2: Batería básica

Define tres SynthDefs simples:
- `\kick` — seno descendente rápido (frecuencia baja que cae con EnvGen)
- `\snare` — mezcla de seno + ruido blanco con envolvente corta
- `\hihat` — ruido blanco con envolvente muy corta y filtro paso alto

Dispara los tres en secuencia manualmente.

## Ejercicio 3: Instrumento melódico

Crea un `SynthDef(\melodia, ...)` con envolvente ADSR. Crea 5 instancias con frecuencias diferentes del acorde de Do mayor (C4=60, E4=64, G4=67, B4=71, D5=74 en MIDI). Convierte MIDI a Hz con `.midicps`.

## Ejercicio 4: Control de panorámica

Toma cualquier SynthDef anterior y añade un argumento `\pan`. Crea 4 instancias con panorámica distribuida: -1, -0.5, 0.5, 1. Escucha el resultado en auriculares.

---

# 7. Próxima Sesión

En la **Sesión 5** conectaremos los instrumentos que hemos definido con el sistema de **Patterns**: la forma de organizar el tiempo y crear secuencias musicales complejas con muy poco código.

- `Routine` y `TempoClock`
- `Pbind` — el motor musical de SuperCollider
- `Pseq`, `Prand`, `Pxrand` y otros patterns esenciales

---

## 📝 Recursos

- [Documentación de SynthDef](https://doc.sccode.org/Classes/SynthDef.html)
- [Documentación de Synth](https://doc.sccode.org/Classes/Synth.html)
- Cheatsheet de UGens y Envelopes (en los materiales del curso)

---

**Un SynthDef es una receta. Un Synth es el plato.** 🎛️

*Módulo 2 · Sesión 4 de 3 — Música en tiempo real*


---

## Código completo de la clase (`sesion4_codigo_clase.scd`)

```supercollider
/* =========================================================
   SuperCollider — Código de Sesión 4
   Módulo 2: Música en tiempo real
   Sesión 4: Instrumentos con SynthDef
   =========================================================

   INSTRUCCIONES:
   - Evalúa primero s.boot
   - Los SynthDef deben evaluarse ANTES de crear instancias con Synth
   - Usa s.plotTree para ver los nodos activos

*/

/* ---------------------------------------------------------
   0. SETUP
   --------------------------------------------------------- */

s.boot;
s.plotTree;    // árbol visual de nodos activos

/* ---------------------------------------------------------
   1. DE Function.play A SynthDef
   --------------------------------------------------------- */

// Forma antigua (atajo)
{ SinOsc.ar(440) * 0.1 ! 2 }.play;

// Forma explícita: SynthDef + Synth
SynthDef(\tono1, {
    var sig;
    sig = SinOsc.ar(440) * 0.1;
    Out.ar(0, sig ! 2);
}).add;

x = Synth(\tono1);   // crear instancia
x.free;              // liberar

/* ---------------------------------------------------------
   2. ARGUMENTOS EN SynthDef
   --------------------------------------------------------- */

SynthDef(\tono2, {
    arg freq = 440, amp = 0.1, pan = 0;
    var sig;
    sig = SinOsc.ar(freq) * amp;
    sig = Pan2.ar(sig, pan);
    Out.ar(0, sig);
}).add;

// Crear con parámetros
x = Synth(\tono2, [\freq, 660, \amp, 0.05]);

// Modificar en tiempo real
x.set(\freq, 880);
x.set(\pan, -0.8);
x.set(\amp, 0.15);
x.set(\freq, 220, \pan, 0.8);

x.free;

/* ---------------------------------------------------------
   3. ARGUMENTOS TIPADOS (forma recomendada)
   --------------------------------------------------------- */

SynthDef(\tono3, {
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.1);
    var pan   = \pan.kr(0);
    var sig;

    sig = SinOsc.ar(freq) * amp;
    sig = Pan2.ar(sig, pan);
    Out.ar(0, sig);
}).add;

x = Synth(\tono3);
x.set(\freq, 550, \pan, 0.5);
x.free;

/* ---------------------------------------------------------
   4. doneAction Y CICLO DE VIDA
   --------------------------------------------------------- */

// SynthDef con envolvente y doneAction
SynthDef(\perc, {
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.2);
    var atk   = \atk.kr(0.01);
    var rel   = \rel.kr(1);
    var env   = EnvGen.kr(Env.perc(atk, rel), doneAction: 2);  // ← se libera solo
    var sig;

    sig = SinOsc.ar(freq) * env * amp;
    Out.ar(0, sig ! 2);
}).add;

// Disparar — se destruye solo al terminar la envolvente
Synth(\perc, [\freq, 440]);
Synth(\perc, [\freq, 660, \rel, 0.3]);
Synth(\perc, [\freq, 880, \atk, 0.1, \rel, 2]);

// Verificar en s.plotTree que no quedan nodos residuales

/* ---------------------------------------------------------
   5. ENVOLVENTE RE-TRIGGERABLE
   --------------------------------------------------------- */

SynthDef(\retrigg, {
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.2);
    var trig  = \trig.tr(1);    // trigger: se activa un ciclo y vuelve a 0
    var env   = EnvGen.kr(
        Env.perc(0.01, 0.5),
        trigger: trig,
        doneAction: 0    // NO liberar — el synth persiste
    );
    var sig;

    sig = SinOsc.ar(freq) * env * amp;
    Out.ar(0, sig ! 2);
}).add;

x = Synth(\retrigg);

// Re-disparar sin crear nuevo synth
x.set(\trig, 1);
x.set(\freq, 660);
x.set(\trig, 1);
x.set(\freq, 880);
x.set(\trig, 1);

x.free;

/* ---------------------------------------------------------
   6. ENVOLVENTE ADSR (sostenida con gate)
   --------------------------------------------------------- */

SynthDef(\pad, {
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.1);
    var gate  = \gate.kr(1);    // 1=sostenido, 0=release
    var env   = EnvGen.kr(
        Env.adsr(0.3, 0.2, 0.7, 1.0),
        gate: gate,
        doneAction: 2
    );
    var sig;

    sig = Saw.ar([freq, freq * 1.005]) * env * amp;  // ligero detune estéreo
    Out.ar(0, sig);
}).add;

x = Synth(\pad, [\freq, 220]);    // empieza A→D→S
x.set(\gate, 0);                   // inicia R (release)

// Acorde
(
x = [220, 275, 330, 440].collect { |f|
    Synth(\pad, [\freq, f, \amp, 0.05])
};
)

x.do { |s| s.set(\gate, 0) };   // liberar todo el acorde

/* ---------------------------------------------------------
   7. LAG — TRANSICIONES SUAVES
   --------------------------------------------------------- */

SynthDef(\conLag, {
    var freq  = \freq.kr(440).lag(1);    // 1 segundo de glissando
    var amp   = \amp.kr(0.1).lag(0.2);
    var sig;

    sig = SinOsc.ar(freq) * amp;
    Out.ar(0, sig ! 2);
}).add;

x = Synth(\conLag);
x.set(\freq, 880);    // glissando suave de 1s hacia 880
x.set(\freq, 220);    // y baja de vuelta
x.set(\freq, 660);
x.free;

/* ---------------------------------------------------------
   8. BATERÍA BÁSICA — tres SynthDefs
   --------------------------------------------------------- */

// Kick — seno descendente
SynthDef(\kick, {
    var freq  = EnvGen.kr(Env([150, 60], [0.15], \exp));
    var amp   = \amp.kr(0.5);
    var env   = EnvGen.kr(Env.perc(0.001, 0.4), doneAction: 2);
    var sig   = SinOsc.ar(freq) * env * amp;
    Out.ar(0, sig ! 2);
}).add;

// Snare — seno + ruido
SynthDef(\snare, {
    var amp  = \amp.kr(0.3);
    var env  = EnvGen.kr(Env.perc(0.001, 0.2), doneAction: 2);
    var tone = SinOsc.ar(200);
    var noise = WhiteNoise.ar;
    var sig  = (tone * 0.4 + noise * 0.6) * env * amp;
    Out.ar(0, sig ! 2);
}).add;

// Hihat — ruido filtrado
SynthDef(\hihat, {
    var amp  = \amp.kr(0.15);
    var env  = EnvGen.kr(Env.perc(0.001, 0.08), doneAction: 2);
    var sig  = HPF.ar(WhiteNoise.ar, 8000) * env * amp;
    Out.ar(0, sig ! 2);
}).add;

// Probar
Synth(\kick);
Synth(\snare);
Synth(\hihat);

/* ---------------------------------------------------------
   9. PLANTILLA LIMPIA PARA TUS SynthDefs
   --------------------------------------------------------- */

SynthDef(\miInstrumento, {

    // Argumentos
    var freq  = \freq.kr(440);
    var amp   = \amp.kr(0.1);
    var pan   = \pan.kr(0);
    var gate  = \gate.kr(1);
    var atk   = \atk.kr(0.01);
    var rel   = \rel.kr(1);

    // Envolvente
    var env = EnvGen.kr(
        Env.perc(atk, rel),
        doneAction: 2
    );

    // Señal
    var sig = SinOsc.ar(freq) * env * amp;

    // Salida
    Out.ar(0, Pan2.ar(sig, pan));

}).add;

Synth(\miInstrumento, [\freq, 440]);
```
