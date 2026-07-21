# Lección 14 — El método de validación en acción (caso cripto BTC 15m/4h)

> Esta lección no enseña una estrategia: enseña **cómo se prueba si una estrategia sirve**, usando
> el proyecto real de cripto (junio 2026) como ejemplo. Es lo más valioso del oficio: casi nadie
> lo hace, y es lo que separa aprender de quebrar.

## El encargo
5 estrategias para **futuros de BTC**, velas de **15 minutos**, **máx 2 indicadores básicos**,
compra y venta (long y short). Las 5: EMA cross, MACD, Donchian (tendencia/momentum); RSI,
Bollinger (reversión).

## El método (los 5 pasos que seguimos)
1. **Backtest honesto** — probar en el pasado CON comisiones, sin mirar el futuro (la posición de
   hoy se aplica al precio de mañana, no al de hoy).
2. **Separar train/test** — optimizar en un 70% de los datos y juzgar en el 30% que la estrategia
   "no vio" (out-of-sample). Si solo medís donde optimizaste, te engañás.
3. **Walk-forward** — el juez de verdad: probar en VARIAS ventanas de tiempo rodantes,
   re-optimizando en el pasado y operando el tramo siguiente. Simula lo que harías en vivo.
4. **Forward-test** — registrar la señal EN VIVO hacia adelante y ver si rinde como el backtest.
5. **Recién entonces**, dinero real con montos chicos.

## Los conceptos nuevos que aparecieron

- **Edge bruto vs neto:** la reversión (RSI/Bollinger) en 15m tenía **+33% bruto** (sin comisiones)
  pero **−1,6% neto**: las comisiones por operar 380 veces se lo comían. *La señal era buena; el
  problema era operar demasiado.* Lección: las comisiones no son un detalle, son el enemigo.
- **Comisión taker vs maker:** pagar con orden a mercado (taker, ~0,04%) cuesta el doble que con
  orden límite (maker, ~0,02%). En estrategias que operan mucho, eso define ganar o perder.
- **Overfitting (sobreajuste):** si probás mil configuraciones y te quedás con la que mejor le fue
  en el pasado, "encontrás" cualquier cosa. Vimos números de +8% a +21% que eran puro espejismo
  (elegidos mirando el test). El número honesto es el que se elige a ciegas en train.
- **Sensibilidad de parámetros:** una estrategia robusta funciona en un RANGO de parámetros. Si
  solo funciona con un número mágico exacto, es frágil (probablemente suerte).
- **Decaimiento de un edge (regime change):** la ruptura (Donchian) en 4h ganó muchísimo
  2023-2024 y se **apagó** en 2025-2026. Los edges no son eternos; el mercado cambia. Lo vimos en
  BTC, ETH y SOL a la vez → fue un cambio de TODO el mercado, no de una moneda.

## El resultado honesto
- En **15m**: ninguna de las 5 tiene edge (ruido + comisiones mandan).
- En **1h/4h**: la tendencia revive un poco, pero el edge de breakout se apagó en 2025-2026.
- **Lo único que sobrevivió el régimen reciente:** el **Squeeze de Bollinger en BTC 4h** —
  una estrategia que NO apuesta a la dirección, sino que **explota el ciclo de la volatilidad**
  (cuando las bandas se comprimen, viene una explosión; se cabalga esa explosión). En los últimos
  6 meses hizo **+13% mientras BTC caía −32%**, con drawdown bajo. Es BTC-específica y sensible a
  parámetros → por eso ahora está en **forward-test** (corriendo cada 4h), no en dinero real.

## La moraleja
La mayoría de las estrategias simples **no tienen edge**, y está bien: descubrirlo en backtest
**te ahorra perder plata real**. Cuando el walk-forward dice "no hay ventaja", se le hace caso —
torturar los datos hasta que "funcionen" es exactamente cómo se pierde dinero. Y cuando algo
**sí** sobrevive (como el Squeeze), no se festeja: se forward-testea antes de arriesgar un peso.

*El framework completo quedó reutilizable en `sistemas/inversiones/cripto_btc_15m/` para probar
cualquier idea futura con este mismo rigor en minutos.*
