# 📈 Análisis Técnico — cómo lee un gráfico el sistema (Lección 2)

> Documento vivo del agente **Tutor**. Aquí aprendes a leer lo que la pestaña "📊 Técnico" del dashboard te muestra. Usamos ejemplos reales del 18-jun-2026.

---

## La idea de fondo
El **Análisis Técnico** no adivina el futuro: mide el **estado actual** del precio (¿sube, baja, está caro, está barato, tiene fuerza?) para tomar decisiones con probabilidad a favor, no por corazonada. El sistema calcula 5 herramientas. Vamos una por una.

---

## 1. Medias móviles (SMA 20 / 50 / 200)
Es el **precio promedio** de los últimos N días, dibujado como una línea suave. Borra el ruido y muestra la dirección.

- **SMA 20** = corto plazo (humor del último mes).
- **SMA 50** = mediano plazo.
- **SMA 200** = la "gran tendencia" (la más importante).

**Cómo se lee:**
- Precio **sobre** sus medias y medias ordenadas (20 > 50 > 200) → **tendencia alcista** 🟢
- Precio **bajo** sus medias (20 < 50 < 200) → **tendencia bajista** 🔴
- Mezclado → **lateral / mixta** ⚪

> 🍎 **Ejemplo AAPL (hoy):** precio $297, sobre la media 50 ($288) y la 200 ($268) = **tendencia de fondo alcista**. PERO bajo la media 20 ($303) = está en un **retroceso corto** dentro de esa tendencia. Eso es justo lo que buscamos para "comprar en la bajada".

---

## 2. RSI (Índice de Fuerza Relativa) — 0 a 100
Mide si el precio está **"sobrecomprado" o "sobrevendido"** en el corto plazo. Es como un termómetro.

- **RSI > 70** = sobrecompra 🔥 (subió mucho y rápido; riesgo de techo/corrección).
- **RSI < 30** = sobreventa 🧊 (cayó mucho; posible rebote).
- **30–70** = zona neutral.

> 🍎 **AAPL hoy:** RSI 39 → bajo, con margen para subir (no está caro). Buena señal para una compra.
> ⚠️ **USD/JPY hoy:** RSI 79 → sobrecompra. Aunque la tendencia sea alcista, comprar ahí es comprar caro. Por eso el scanner lo marcó "VIGILAR (R:R bajo)", no "COMPRAR".

---

## 3. MACD — el medidor de impulso (momentum)
Compara dos medias rápidas para decir si la **fuerza** del movimiento está creciendo o muriendo. En el dashboard lo ves como barras (histograma).

- **Cruce alcista** (barras sobre cero / verdes) = el impulso comprador manda.
- **Cruce bajista** (barras bajo cero / rojas) = el impulso vendedor manda.
- Lo más útil: si las barras **se achican** hacia cero, el movimiento se está agotando (puede venir un giro).

> 🍎 **AAPL hoy:** MACD en cruce bajista PERO el histograma **mejorando** = la caída se está frenando. Coherente con "está terminando el retroceso".

---

## 4. Soporte y Resistencia — el piso y el techo
- **Soporte:** precio donde históricamente deja de caer (un "piso" donde aparecen compradores).
- **Resistencia:** precio donde deja de subir (un "techo" donde aparecen vendedores).

Se usan para decidir **dónde entrar, dónde poner el stop y dónde tomar ganancia**.

> 🍎 **AAPL hoy:** soporte ~$285, resistencia ~$317. Por eso pusimos el stop **bajo** el soporte ($283) y el objetivo cerca de la resistencia ($312).

---

## 5. ATR (Average True Range) — el medidor de volatilidad
Dice **cuánto se mueve en promedio** el activo por día (en dólares). No dice dirección, dice **cuánta gasolina** tiene.

- Sirve para poner el **stop a una distancia sensata**: ni tan cerca que te saque el ruido normal, ni tan lejos que arriesgues de más.
- Regla del sistema: **stop a 2×ATR** del precio.

> 🍎 **AAPL hoy:** ATR ~$8. El stop a 2×ATR quedó ~$281–283. Así, el vaivén normal de Apple no te saca por error.

---

## Cómo junta todo el sistema (el "score" del scanner)
La pestaña 🔍 **Oportunidades** combina estas señales en un **puntaje**:

| Señal | Suma/resta al score |
|---|---|
| Tendencia alcista / bajista | +2 / −2 |
| Precio sobre / bajo media 20 | +1 / −0,5 |
| RSI en sobreventa / sobrecompra | +1,5 / −1,5 |
| MACD cruce alcista / bajista | +1 / −1 |
| Momentum mejorando / debilitándose | +0,5 / −0,5 |

Luego le suma el **R:R** (riesgo:recompensa) y traduce todo a: 🟢 COMPRAR · 🟡 VIGILAR · ⚪ ESPERAR · 🔴 EVITAR.

> 🎯 **La regla de oro:** el técnico te dice *cuándo* y *a qué precio*; pero **nunca** se opera solo por el gráfico. Siempre se cruza con fundamental + sentimiento + gestión de riesgo (Lección 3).

---

### ✍️ Mini-repaso
- Tendencia = medias. Caro/barato = RSI. Fuerza = MACD. Piso/techo = soporte/resistencia. Volatilidad = ATR.
- "Comprar en la bajada" = tendencia de fondo alcista + retroceso corto (RSI bajo) cerca de un soporte.

> Próxima lección (03): **Gestión de riesgo** — la fórmula exacta para saber cuántas acciones comprar sin arriesgar de más.
