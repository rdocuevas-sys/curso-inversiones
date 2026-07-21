# Lección 8 — Cómo invierten los grandes fondos (y qué copiamos)

> Investigación de 12 fondos top (22-jun-2026) para educar nuestro equipo de Acciones.
> La idea: no inventar, sino aprender de los que llevan décadas ganando — y adaptarlo a
> nuestra escala (paper trading, capital chico, foco acciones EE.UU.).

---

## Los 12 fondos, en una línea cada uno

**Quant (modelos, cero emoción):**
- **Renaissance / Medallion** — el mejor track record de la historia (Sharpe >2, ~39% neto/año 31 años). Cientos de señales chiquititas combinadas en UN modelo. OJO: su retorno dependió de apalancamiento 20:1 que el IRS declaró abusivo (multa $7.000M) → **no se copia**.
- **Two Sigma** — plataforma centralizada, 250+ PhDs, ensamble de señales débiles + neutralización de factores.
- **D.E. Shaw** — Sharpe ~1,44 ≈ **3 veces** el de sus estrategias sueltas, solo por combinar estrategias poco correlacionadas. Devolvió la mitad de las ganancias para no diluir el edge (disciplina de capacidad).

**Pod shops (= NUESTRO modelo: equipos separados + riesgo central):**
- **Citadel · Millennium · Point72** — decenas/cientos de "pods" (equipos) autónomos, con un **Riesgo central** que reparte el capital y los apaga si pierden.

**Acciones long (cómo eligen QUÉ comprar):**
- **Berkshire (Buffett)** — value: negocios excelentes (ROE alto, foso, poca deuda) a precio razonable. Muy concentrado (top 10 = 91%).
- **Baillie Gifford** — growth a 5-10 años: cazan los pocos ganadores que hacen 10-50x; toleran caídas de -45% en el camino.
- **Tiger Global** — growth/tech, pero **caso de estudio de lo que NO hacer**: en 2022 cayó ~-56% por concentrar + sobrepagar crecimiento + apalancar.

**Factores / macro / disciplina:**
- **AQR** — factores académicos: value, momentum, quality, carry. Su hallazgo de oro abajo.
- **Bridgewater** — macro sistemático + risk parity (dimensionar por riesgo, no por dólares).
- **Jane Street** — market maker: edge chico y repetible × disciplina vence a la apuesta heroica.

---

## Las 5 lecciones que SÍ copiamos

### 1. El fundamental decide QUÉ; el técnico decide CUÁNDO
Las tres casas de acciones long filtran *qué* comprar por **calidad**, y dejan el *cuándo* a otra capa. Para nosotros: armar una **lista blanca** de acciones de calidad y **solo hacer swing técnico sobre esa lista**. Nunca operar un nombre que no pase el filtro fundamental.

### 2. Combinar señales débiles e independientes (no una "señal mágica")
Lo que más se repite (RenTech, Two Sigma, D.E. Shaw, AQR): el edge sale de **varias señales poco correlacionadas combinadas**, no de una sola. El hallazgo de oro de **AQR**: *value y momentum se mueven al revés* (lo barato suele venir cayendo; lo que sube suele estar caro), así que **combinarlos** da una cartera mucho mejor que cualquiera solo. La receta práctica:
> **Momentum + Quality como núcleo, Value como contrapeso**, integrados en **un solo puntaje por acción**.
Es decir: comprar lo que **sube Y es rentable/de calidad** (evita el "momentum basura"), no solo lo que sube.

### 3. Calidad = rentabilidad + crecimiento + balance sano + líder
Filtro concreto y replicable:
- **ROE ≥ 15%** sostenido (Buffett) **o** crecimiento de ingresos **> 15-20%** sostenido (Baillie/Tiger),
- **Flujo de caja libre positivo** y **Deuda/EBITDA < 2-3x** (esto descarta el "growth sin ganancias" que reventó a Tiger en 2022),
- **#1-2 de su categoría** con ventaja (foso),
- bonus: recompra acciones / dividendo sostenible.

### 4. El Riesgo central es el corazón — y ya lo tenemos (modelo pod-shop)
Los pod shops gobiernan equipos autónomos con un **Riesgo central** que:
- **Stop-out escalonado** (documentado en Millennium): a **-5%** de caída recorta el capital del equipo a la mitad; a **-7,5%** lo apaga y devuelve el capital al pool.
- **Reparte el capital** hacia los equipos que generan resultados consistentes y se lo quita a los que pierden. **Premia consistencia, no apuestas grandes.**
- **Dimensiona por riesgo/volatilidad** (Bridgewater), no por dólares: menos tamaño a lo volátil.
- **"Modo Academy" (Point72):** un equipo nuevo prueba en **paper aislado** y solo recibe capital real tras demostrar track record + disciplina. ← justo donde estamos.

### 5. Validar honesto y no sobre-concentrar
- Backtests **netos de comisiones y slippage**; rechazar señales sin lógica económica; vigilar que la señal **siga viva** (no se haya muerto). Perseguir **Sharpe alto y consistencia**, no el "trade del año".
- **Concentración con límites:** tope de peso por posición y por sector; nunca apalancamiento agresivo. La disciplina de salida (stop) la aporta nuestra capa de swing — que es justo lo que a Baillie y Tiger les faltó.

---

## Qué significa esto para NUESTRO equipo de Acciones
1. **Universo = lista blanca de calidad** (filtros del punto 3) → solo operamos esos nombres.
2. **Puntaje integrado** momentum + quality (+ value de contrapeso) sobre el swing técnico actual.
3. **Riesgo central estilo pod-shop:** stop-out 5%/7,5%, sizing por volatilidad, tope por sector, modo Academy.
4. **Probar 3 perfiles** (conservador/balanceado/agresivo) en backtest neto de costos y en paper, y dejar que los datos enseñen.

*Fuentes: 13F (SEC EDGAR/whalewisdom), cartas de Berkshire, papers de AQR (Value & Momentum Everywhere), Bridgewater (All Weather), análisis de Net Interest/The Diff sobre pod shops. Las cifras duras son verificables; la mecánica interna de las señales es propietaria (principios generales de la industria).*
