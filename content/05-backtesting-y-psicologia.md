# 🧪 Backtesting y Psicología — confiar en datos, no en emociones (Lección 5)

> Documento vivo del agente **Tutor**. Las dos cosas que separan a un trader que sobrevive de uno que se funde la cuenta: **probar tus ideas con datos** (backtesting) y **controlar tu cabeza** (psicología). Usamos lo que vivimos el 18-jun-2026.

---

## Parte 1 — Backtesting: ¿tu estrategia sirve o es suerte?

### Qué es
Un **backtest** agarra tu estrategia y la "rebobina" sobre años de historia: *"si hubiera seguido estas reglas en los últimos 3 años, ¿habría ganado o perdido?"*. Es probar la receta antes de cocinarla con plata real.

### La regla de oro: NO mirar el futuro (look-ahead)
El error #1 de los backtests malos es usar información que no tendrías en el momento. Nuestro backtester es honesto: en cada día solo usa datos **hasta ese día**, y entra **en la apertura del día siguiente**. Si haces trampa con el futuro, el backtest se ve hermoso y luego pierdes en real.

### Lo que descubrimos hoy (caso real)
Probamos la señal del sistema en ~3 años:
- Resultado inicial: **+9,91R** en 136 operaciones. (1R = lo que arriesgas por trade, ~1,5% del capital.)
- **El hallazgo:** ganaba en **acciones y metales con tendencia** (AMD +9,3R, Plata, Oro, AAPL…) pero **perdía feo en cripto en mercado bajista** (AVAX −6R, DOGE −5,3R…).

### De dato a mejora (esto es lo valioso)
Con ese hallazgo, le pusimos al sistema un **filtro**: *no comprar cripto cuando está bajo su media de 200 días* (señal de tendencia bajista de fondo). Re-backtest:
- **+9,91R → +18,91R** (casi el doble), con 30 operaciones perdedoras menos.

👉 Moraleja: el backtest no solo te dice si algo sirve, **te muestra cómo mejorarlo**. Y siempre con honestidad: aún así la ventaja es **frágil** y no incluye comisiones — por eso seguimos en paper.

### Métricas que miramos
- **Win rate:** % de trades ganadores. (Ojo: puedes ganar con 40% de aciertos si tu R promedio es bueno.)
- **R promedio / R total:** cuánto ganas por trade y en total, medido en múltiplos de riesgo.
- **Drawdown:** la peor caída desde un pico. Mide el dolor máximo que habrías aguantado.
- **Expectativa:** lo que esperas ganar (en R) por operación, en promedio. Si es positiva, el sistema tiene ventaja.

---

## Parte 2 — Psicología: tu peor enemigo eres tú

Aunque la estrategia sea buena, **tus emociones la pueden arruinar**. Los sesgos más caros:

| Sesgo | Qué te hace hacer | El antídoto del sistema |
|---|---|---|
| **FOMO** (miedo a quedarse afuera) | Comprar caro porque "está subiendo y me lo pierdo" | El sistema solo entra con R:R y reglas; si ya subió mucho (RSI alto), dice VIGILAR, no COMPRAR |
| **Aversión a la pérdida** | Mover el stop "para darle una chance" → pérdida chica se vuelve enorme | El stop es automático (bracket/auto-cierre); no se mueve |
| **Sesgo de confirmación** | Solo leer noticias que apoyan lo que ya quieres hacer | El agente de Sentimiento te muestra titulares neutrales + el índice |
| **Exceso de confianza** | Apostar grande tras unos aciertos | Regla fija: máx 1-2% por trade, siempre |
| **Overtrading** | Operar por aburrimiento → muchas comisiones, malas entradas | El sistema dice ESPERAR cuando no hay buen setup (¡y está bien!) |
| **Revancha (revenge trading)** | Tras perder, "recuperar" con un trade impulsivo | Las reglas no cambian por cómo te sientes |

### La idea central
El sistema existe en gran parte para **sacarte la emoción de encima**: reglas claras, stops automáticos, tamaño de posición calculado, y un veredicto basado en datos. Tú apruebas, pero la disciplina la pone la máquina.

> 🎓 **Frase para recordar:** *"El mercado transfiere dinero del impaciente al paciente."* No operar es una posición. Esperar el setup correcto es la mitad del trabajo.

---

## ✍️ Mini-repaso
- **Backtest** = probar con historia, sin mirar el futuro. Te dice si hay ventaja y **dónde** (hoy: sí en acciones, no en cripto bajista).
- Una **expectativa positiva en R** + **gestión de riesgo** + **disciplina** = supervivencia y crecimiento.
- Tu cabeza (FOMO, miedo, revancha) es el mayor riesgo. Por eso automatizamos las reglas.
- Seguimos en **paper** porque la ventaja, aunque real, todavía es frágil. Validar antes de arriesgar.

> Próxima lección (06): leer un balance de empresa y las métricas on-chain de una cripto (fundamental a fondo).
