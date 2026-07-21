# Lección 7 — Validar estrategias y por qué "lo lento y aburrido" gana

> Nace de la sesión del 20-jun-2026, donde probamos muchas ideas y descubrimos cuáles sirven.
> La idea central: **validar es tan importante como inventar.** Y validar significa también
> tener el coraje de decir "esta idea no sirve" cuando los datos lo dicen.

---

## 1. Por qué lo RÁPIDO casi nunca gana (el enemigo: los costos)

Probamos varias ideas de "ganar rápido" y **todas perdieron**:
- Scalping de cripto (entrar/salir en minutos u horas).
- Comprar y vender apostando a un movimiento fijo de 3%.
- Mean-reversion veloz (RSI2).
- Opciones intradía.

¿Por qué? Por una razón matemática simple: **cada compra-venta paga un costo** (comisión +
diferencial). Mientras más operas, más veces pagas. Si buscas ganancias chicas y rápidas, el
costo se las come antes de que ganes.

**El número que lo decide:** si pones objetivo +3% y freno −3%, con la comisión necesitas
**acertar la dirección el 60% de las veces** solo para no perder. El azar es 50%. Y nadie
predice el próximo 3% con 60% de acierto. Por eso el "dinero fácil y rápido" es, casi siempre,
el que más rápido se pierde.

---

## 2. La salida: que las GANANCIAS sean más grandes que las PÉRDIDAS

Si no puedes adivinar mejor la dirección, hay otra palanca: **dejar correr al ganador y cortar
rápido al perdedor.** Si tu ganador promedio vale 3 veces tu perdedor, puedes acertar solo el
35% de las veces y aún ganar. Eso se logra con *swing* (días/semanas) y *stops móviles* — no
con scalping. Es menos emocionante, pero es lo que gana.

---

## 3. Cómo se VALIDA una estrategia (nuestro método honesto)

Nunca creemos el backtest de nadie (ni el nuestro a la primera). Una estrategia es creíble solo si:
1. **Incluye costos** (comisión + diferencial). Sin costos, casi todo "funciona".
2. **Pasa fuera de muestra (out-of-sample):** se prueba en datos que el sistema NO usó para
   ajustarse. Si ahí sigue ganando, no es "sobreajuste" (no se aprendió el pasado de memoria).
3. **Es robusta:** funciona en varias ventanas de tiempo y con distintos parámetros, no solo
   con números "mágicos".

Medimos con: **expectativa** (cuánto gano por operación en promedio), **profit factor** (>1 gana),
**Sharpe** (retorno por unidad de riesgo) y **drawdown** (la peor caída — cuánto dolor aguantas).

---

## 4. Lo que SÍ validamos como bueno (20-jun)

- **🧱 Núcleo defensivo (Faber):** cada mes, tener un ETF si está sobre su media de 10 meses; si
  no, a caja. En 33 años: rentabilidad ajustada por riesgo *mejor* que comprar y mantener, pero
  con caídas de **−12% en vez de −51%**. Su valor no es ganar más, es **caer mucho menos**
  (dormir tranquilo). Estrategia de **largo plazo**.
- **💱 Euro en pesos (EUR/CLP):** sí rebota → comprar el dip y vender al volver a la media gana.
- **📈 Acciones/índices/metales con tendencia (swing):** nuestro sistema táctico, ya validado.

## 5. Lo que validamos como MALO (y descartamos con orgullo)

- Scalping de cripto, bracket fijo 3%, RSI2, opciones intradía → pierden tras costos.
- **Dólar en pesos (USD/CLP) para tradear:** es casi aleatorio. Sirve como **ahorro**
  (comprar dólares baratos y guardar), no para especular.
- Ventas en corto y forex sistemático de pares mayores → sin ventaja robusta.

> **La gran lección:** validar también es decir que no. Cada idea que descartamos con datos es
> plata que NO perdimos. Un buen sistema no es el que tiene más estrategias — es el que sabe
> cuáles funcionan, cuáles no, y tiene la disciplina de operar solo las primeras.

---

## 6. Bonus: cómo usar GitHub sin que te vendan humo

Casi ningún repositorio que diga "estrategia rentable" lo es de verdad (si lo fuera, no lo
regalarían). Lo valioso de GitHub son: (a) las **herramientas** de backtesting (freqtrade,
vectorbt) y (b) las **estrategias con respaldo académico** (papers). Y a esas hay que
**reproducirlas en tu propio backtester honesto** antes de creerles. Eso fue justo lo que
hicimos con Faber y compañía.
