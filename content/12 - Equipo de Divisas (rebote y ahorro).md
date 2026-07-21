# Lección 12 — Equipo de Divisas: rebote (EUR/CLP) y ahorro (USD/CLP)

> Educamos la mesa de Divisas (22-jun). Conclusión del backtest de 20+ años: **no todo par sirve
> para tradear.** Hay que distinguir el que REBOTA del que es ~aleatorio. Mesa en modo Academy.

---

## El manual del equipo

**Qué opera:** dos pares chilenos, cada uno con una lógica DISTINTA según lo que mostraron los datos.

**1) EUR/CLP — reversión a la media (rebote).** El backtest mostró que el euro/peso tiende a volver
a su promedio (autocorrelación favorable, 79% de acierto en muestra chica). Regla:
- **Comprar el dip:** cuando el precio cae por debajo de su banda inferior (media 20 − K·desv.).
- **Vender en la media:** objetivo = volver a la media 20; stop si sigue cayendo.
- Es una apuesta CONTRARIAN de corto plazo, con riesgo definido.

**2) USD/CLP — solo ahorro (NO se tradea).** El dólar/peso resultó **~aleatorio** (autocorrelación ≈0):
intentar tradear su tendencia no tiene edge. Pero sí sirve como **ahorro/protección**:
- **Dólar barato** (bajo su promedio, z ≤ −1) → COMPRAR Y GUARDAR (sin apuro de vender).
- **Dólar caro** (z ≥ +1) → no acumular; si necesitas pesos, cambiar parte.

**El research propio = el dólar (macro).** Lo que mueve estos pares es la fuerza del dólar global
(FRED/DXY) y el apetito de riesgo. La regla: **no pelear contra el dólar** (ya integrada como filtro
para forex en el scanner).

**Riesgo:** presupuesto paper de la mesa (override `DIVISAS_BUDGET`), capital simbólico (Academy).
Opera en el **paper local del VPS** (no Alpaca).

## Ruta de educación (fases)
- **F1 — EUR/CLP rebote, posiciones chicas.** ✅
- **F2 — Régimen del dólar (FRED/DXY) como filtro.** ✅ (ya integrado en el scanner para forex)
- **F3 — Más cruces y carry** (diferencial de tasas).

## Límite honesto
La muestra de EUR/CLP es **chica** → el edge es prometedor pero no tan robusto como el de
acciones/índices. Por eso va con capital simbólico y posiciones pequeñas. USD/CLP, explícitamente,
**no se tradea** (sería tirar una moneda al aire); solo ahorro.
