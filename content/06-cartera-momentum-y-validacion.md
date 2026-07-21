# Lección 6 — Elegir entre varios, validar de verdad, y cuándo NO operar

> Esta lección sale de las 4 mejoras del 19-jun-2026. Tres ideas nuevas: **rankear en vez de mirar uno por uno** (momentum cross-sectional), **probar la estrategia en el tiempo** (walk-forward), y **por qué a veces lo más rentable es NO hacer algo** (el caso de los cortos).

---

## 1. Momentum cross-sectional: ranking en vez de "sí/no"

Hasta ahora el sistema miraba cada activo **por separado**: "¿AAPL tiene buen setup? ¿sí o no?". El problema: un día pueden aparecer 6 activos "buenos" y no caben todos — tienes USD 10.000, no infinito.

**Momentum** = qué tanto ha subido un activo en los últimos meses. Aquí usamos el **retorno a 3 meses** (63 días de mercado). La idea, muy estudiada en finanzas: *lo que viene subiendo fuerte tiende a seguir subiendo un tiempo* (no para siempre — por eso hay stops).

**Cross-sectional** = "comparando entre ellos" (de lado a lado), no contra su propio pasado. En vez de preguntar "¿AAPL está bien?", preguntamos "**de los que pasaron el filtro hoy, ¿cuáles son los 4 mejores?**" y los ordenamos por momentum.

Así el sistema arma una **cartera top-N** con reglas de seguridad:
- **Máx 4 posiciones** a la vez (no te desparramas).
- **Heat total ≤ 6%**: "heat" es el riesgo total de la cartera sumado. Si arriesgas 1,5% por trade, 4 trades = 6%. Es el máximo que puedes perder si **todos** tocan su stop a la vez. Es tu cinturón de seguridad de cartera.
- **Máx 2 por mercado**: no terminar con 4 cripto. Diversificar = no poner todos los huevos en la misma canasta.

> En la reco diaria ahora ves "Momentum 3m: X%" en cada activo: es el número con que se ordenaron.

---

## 2. Walk-forward: ¿la estrategia funciona, o tuvimos suerte con los números?

Un **backtest** normal prueba la estrategia en todo el pasado de una vez. Riesgo: que los parámetros (ej. "ADX > 25", "stop a 3×ATR") estén **ajustados a medida** de ese pasado y fallen en el futuro. Eso se llama **sobreajuste** (*overfitting*): como un alumno que memoriza las respuestas del ensayo en vez de aprender la materia.

**Walk-forward** lo combate de dos formas:
1. **Ventanas rodantes en el tiempo:** parte la historia en trozos (aquí 4) y revisa que la estrategia gane en **varios períodos distintos**, no solo en uno afortunado. Resultado nuestro: **3 de 4 ventanas positivas**.
2. **Barrido de parámetros:** prueba muchas combinaciones (aquí 27: distintos ADX, stop y ventana de momentum) y mira cuántas siguen siendo rentables. Si solo gana con UNA combinación exacta, es sospechoso. Resultado nuestro: **24 de 27 combos rentables (89%)**.

> Traducción: la estrategia de seguir tendencias **no depende de un número mágico** — es robusta. Eso da confianza real, no falsa.

---

## 3. El caso de los cortos: a veces la mejor decisión es NO operar

"Ponerse **corto**" (*short*) = apostar a que algo **baja**: vendes algo prestado caro y lo recompras barato. Es el espejo de comprar.

Construimos toda la lógica para shortear en mercados bajistas… y después la **probamos honestamente**. El resultado fue claro: **no hay ventaja confiable**. Ganaba un poquito en los datos con que se diseñó, pero **perdía al probarla en datos nuevos** (fuera de muestra). Eso es la señal clásica de algo que *parece* funcionar pero no.

**Decisión:** dejamos el código hecho y validado, pero **apagado** por defecto (con un aviso de "experimental"). Es la misma disciplina que ya aplicamos antes con otra estrategia (RSI2).

> La lección más cara de evitar en trading: **operar algo solo porque lo construiste o porque "se siente bien".** Si los datos no muestran ventaja, no operarlo **es** la jugada rentable. No perder plata es ganar.

---

### Resumen en una frase
Elige los mejores comparándolos (no de a uno), confía en la estrategia solo si aguanta varios períodos y muchos parámetros, y ten el coraje de **apagar** lo que no demuestra ventaja.
