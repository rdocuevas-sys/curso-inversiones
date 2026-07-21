# 🎓 PROGRAMA MAESTRO — De cero a gestor de una firma de inversiones

> **Para quién:** Raimundo, con el objetivo declarado de **tomar control de una firma de inversiones**:
> entender, debatir y decidir libremente sobre cada inversión, los mercados pasados y los actuales.
> **Modelo:** este programa condensa lo que enseñan los mejores programas del mundo —
> el **CFA Program** (niveles I-III, el estándar global del buy-side), los MBA de finanzas de
> **Wharton / Chicago Booth / MIT Sloan**, el **CMT** (análisis técnico profesional) y el canon
> de los practicantes (los libros que se leen en los escritorios de los fondos, no solo en aulas).
> **Método:** cada módulo se estudia CONTRA el sistema real — nuestras operaciones, backtests y
> reportes son los casos de estudio. Terminas cada módulo debatiendo con el Tutor (en `/inversiones`)
> hasta poder defender una posición con argumentos.
>
> **Duración estimada:** dedicándole 8-10 h/día: **Nivel 1 ≈ 3-4 semanas · Nivel 2 ≈ 6-8 semanas ·
> Nivel 3 ≈ 8-10 semanas · Nivel 4 ≈ continuo.** (Un CFA completo toma ~4 años; esto es la ruta
> compacta del practicante con tutor a demanda.)

---

## Cómo usar este programa
1. **Orden estricto dentro de cada nivel**, niveles en secuencia. No saltarse los checkpoints.
2. Cada módulo tiene: **conceptos** (la terminología que hay que dominar), **lectura base**
   (el libro/recurso canónico), **conexión al sistema** (dónde ya vive esto en nuestro código/curso)
   y **checkpoint** (lo que debes poder hacer/debatir para aprobar).
3. Las lecciones L1-L14 de esta carpeta son material YA escrito para ti — se citan donde calzan.
4. Al terminar un checkpoint, díselo al Tutor en `/inversiones`: te tomará el "examen oral"
   (debate socrático) y lo anotamos aquí con ✅.

---

# NIVEL 1 — FUNDAMENTOS (el idioma de los mercados)
*Equivalente a: Economics/Accounting core de un MBA + CFA I (parcial). Objetivo: que ninguna
palabra de un reporte financiero o de nuestro dashboard te resulte ajena.*

## Módulo 1.1 — Qué es un mercado y quiénes juegan
- **Conceptos:** activo, emisor, bolsa, OTC, broker/dealer, market maker, liquidez, spread bid/ask,
  volumen, capitalización, free float, índice (S&P 500, Nasdaq, IPSA), ETF, fondo mutuo vs hedge fund,
  buy-side vs sell-side, institucional vs retail, corto (short), apalancamiento, margen.
- **Lectura base:** *"A Random Walk Down Wall Street"* (Malkiel) — panorama completo y escéptico.
- **Conexión al sistema:** L1 (`01-conceptos-base.md`); la watchlist multi-mercado del dashboard.
- **Checkpoint:** explicar en 5 minutos, sin notas, cómo fluye una orden desde que la apruebas
  hasta que Alpaca la llena, y qué es el spread que pagamos en cada punta.

## Módulo 1.2 — Las clases de activo (nuestros 6 mercados y los que faltan)
- **Conceptos:** acciones (común/preferente, ADR), bonos (cupón, yield, duración, curva de tasas,
  high yield vs investment grade), divisas (pares, pips, carry), commodities (futuros, contango/
  backwardation, roll), cripto (spot, perpetuos, funding rate, on-chain), inmobiliario (REITs),
  private equity/venture (para conversar con LPs), cash equivalents (T-bills, BIL).
- **Lectura base:** CFA I "Equity & Fixed Income" (resumen) + *"The Little Book of Common Sense
  Investing"* (Bogle) para la base indexada.
- **Conexión:** L10-L13 (equipos por mercado); el cesto del Núcleo (SPY/QQQ/IWM/EEM/EFA/GLD/TLT).
- **Checkpoint:** para CADA activo del Núcleo, decir qué es, qué lo mueve, y por qué está (o no)
  sobre su media de 10 meses HOY (leyéndolo del reporte diario).

## Módulo 1.3 — Contabilidad y estados financieros (leer una empresa)
- **Conceptos:** balance, estado de resultados, flujo de caja (operativo/inversión/financiamiento),
  ingresos vs utilidad, EBITDA, margen bruto/operativo/neto, EPS, ROE/ROA/ROIC, deuda neta,
  working capital, dilución, buybacks, dividendos, GAAP vs ajustado ("earnings de mentira").
- **Lectura base:** *"Financial Statements"* (Ittelson) — el más claro para partir; luego
  *"Quality of Earnings"* (O'glove) para detectar maquillaje.
- **Conexión:** `data/fundamental.py` (PER, márgenes, crecimiento que ya usamos como gate).
- **Checkpoint:** tomar el 10-K de GOOGL (o Visa) y explicar de dónde sale la plata, en qué se va,
  y qué mirarías tú ANTES de aprobar una posición.

## Módulo 1.4 — Macro para inversionistas (el clima donde todo pasa)
- **Conceptos:** PIB, inflación (CPI/PCE), tasas de interés, la Fed y el ciclo de política monetaria,
  curva de tasas (inversión = recesión), dólar (DXY), risk-on/risk-off, VIX, empleo (NFP),
  ciclo económico (expansión→peak→recesión→recuperación), estanflación, QE/QT.
- **Lectura base:** *"How the Economic Machine Works"* (Dalio, video+paper gratis) +
  *"The Alchemy of Finance"* (Soros) para reflexividad.
- **Conexión:** `data/macro.py` (régimen del dólar/tasas/VIX que filtra nuestras operaciones);
  la etiqueta de régimen del reporte diario; L10.
- **Checkpoint:** leer el bloque "Macro" del reporte de hoy y argumentar: ¿qué activos favorece
  este régimen y por qué? Comparar con lo que dice el sistema.

## Módulo 1.5 — Riesgo y retorno (la matemática mínima)
- **Conceptos:** retorno simple vs compuesto (CAGR), volatilidad (desviación estándar), correlación,
  drawdown, Sharpe/Sortino, distribuciones de colas gordas, esperanza matemática (expectativa),
  R-múltiplos, riesgo de ruina, position sizing (fórmula de % fijo), Kelly (y por qué se usa fracción).
- **Lectura base:** *"Fooled by Randomness"* (Taleb) — humildad estadística antes que fórmulas.
- **Conexión:** L3 (gestión de riesgo), L5; nuestro sizing 1-2% y el heat de cartera (6%).
- **Checkpoint:** calcular a mano el R-múltiplo y el efecto en el capital de nuestras 3 cerradas
  reales (GOOGL −$139,50, AAPL −$149, spread +$140) y explicar por qué el sistema sobrevive
  a rachas perdedoras.

---

# NIVEL 2 — ANALISTA (las tres lentes + derivados)
*Equivalente a: CFA I-II + CMT I-II. Objetivo: generar y defender una tesis de inversión propia
con las tres lentes (técnica, fundamental, macro/sentimiento), y dominar opciones.*

## Módulo 2.1 — Análisis técnico serio (CMT, sin astrología)
- **Conceptos:** tendencia y sus definiciones operativas (medias móviles, HH/HL), soporte/resistencia,
  momentum (RSI, MACD, ROC), volatilidad (ATR, Bollinger), ADX (fuerza de tendencia), volumen,
  timeframes múltiples y su alineación, breakouts vs reversión a la media (las DOS familias),
  whipsaw, patrones (con escepticismo: qué tiene evidencia y qué es folklore).
- **Lectura base:** *"Technical Analysis of the Financial Markets"* (Murphy) — la biblia CMT;
  *"Evidence-Based Technical Analysis"* (Aronson) — el filtro científico.
- **Conexión:** L2; `data/analisis_tecnico.py` y el scanner (score, filtros ADX≥25, no-extendido).
- **Checkpoint:** tomar 3 activos del scanner de hoy (1 COMPRAR/VIGILAR, 1 ESPERAR, 1 EVITAR)
  y defender o ATACAR la clasificación del sistema, indicador por indicador.

## Módulo 2.2 — Análisis fundamental y valorización
- **Conceptos:** valor intrínseco, DCF (flujos descontados, WACC, valor terminal y su fragilidad),
  múltiplos (P/E, EV/EBITDA, P/S, PEG) y cuándo usar cada uno, ventajas competitivas (moats),
  ciclo de vida de la empresa, growth vs value, calidad (ROIC sostenido), catalizadores,
  guidance y earnings (PEAD — el drift post-earnings), price targets de analistas (sus sesgos).
- **Lectura base:** *"The Intelligent Investor"* (Graham, caps. 8 y 20 mínimo) +
  *"Valuation"* (McKinsey) como referencia + cartas anuales de Buffett (gratis, oro puro).
- **Conexión:** la lista blanca de calidad (`agentes/seleccion_acciones.py`), sesgos del veredicto.
- **Checkpoint:** armar una tesis de 1 página de una acción del S&P 500 que NUESTRO sistema
  NO tenga en cartera, con valorización por múltiplos, y debatirla con el Tutor.

## Módulo 2.3 — Sentimiento, flujos y microestructura
- **Conceptos:** Fear & Greed, put/call ratio, posicionamiento (COT), short interest, flujos de
  fondos, sentimiento de noticias (léxicos financieros), IPOs y lock-ups (caso SPCX), market
  microstructure básica (tipos de orden, slippage, impacto, HFT — por qué no competimos ahí),
  funding rate y open interest en cripto (nuestro filtro validado).
- **Lectura base:** *"The Art of Contrary Thinking"* (Neill) + papers de sentimiento LM.
- **Conexión:** `data/sentimiento.py`, radar de noticias, vigía de IPOs; sesión 54 (filtro funding).
- **Checkpoint:** explicar el whipsaw del 30-jun del Squeeze BTC y por qué el filtro de funding
  lo habría evitado — con los números del backtest (OOS 40,4%→48,4%).

## Módulo 2.4 — OPCIONES a fondo (nuestra mesa 🎲)
- **Conceptos:** calls/puts, valor intrínseco vs temporal, los Greeks (delta, gamma, theta, vega)
  y qué "compra" cada estrategia, IV vs volatilidad realizada, IV Rank, skew, term structure,
  spreads verticales (debit/credit), iron condors, calendars, covered calls, cash-secured puts,
  el volatility risk premium (por qué vender prima cara tiene edge), gestión: 21 DTE, % del máximo,
  delta-notional (la exposición real), asignación y ejercicio, OCC symbols.
- **Lectura base:** *"Option Volatility and Pricing"* (Natenberg) — LA referencia;
  material gratuito de tastytrade (mecánicas y gestión).
- **Conexión:** L6 y L9; `estratega_opciones.py` (debit vs credit por IV Rank), `gestor_opciones.py`
  (las reglas que HOY nos hicieron cerrar GOOGL con +$140).
- **Checkpoint:** explicar el trade completo del spread GOOGL 340/380: por qué esos strikes,
  qué Greeks tenía al abrir, por qué la regla de 21 DTE, y qué hubiera pasado manteniéndolo.
  Después: armar tú un spread hipotético sobre un líder actual y defender strikes y vencimiento.

## Módulo 2.5 — Futuros, divisas y cripto (los mercados apalancados)
- **Conceptos:** futuros (margen, mark-to-market, roll, contango), FX (carry trade, PPP, el rol de
  las tasas — por qué "no pelear contra el dólar"), cripto (tokenomics, FDV/cap, dilución,
  liquidez, salud de desarrollo, perpetuos y funding, custodia, por qué la TA simple se apagó).
- **Lectura base:** *"Currency Trading and Intermarket Analysis"* (Lien) + nuestros hallazgos
  (L11, L12, L14 — el caso cripto completo).
- **Conexión:** mesa de Divisas (EUR/CLP), vara alta cripto, laboratorio `cripto_btc_15m/`.
- **Checkpoint:** defender ante el Tutor por qué el sistema NO opera forex sistemático y por qué
  cripto está en "academy" — usando la evidencia de nuestros backtests, no opiniones.

---

# NIVEL 3 — GESTOR DE CARTERA (portfolio management + quant)
*Equivalente a: CFA III + el stack cuantitativo de un fondo sistemático. Objetivo: diseñar,
validar y gobernar carteras completas — lo que hace el sistema, pero pudiendo tú auditarlo.*

## Módulo 3.1 — Teoría de carteras (y sus límites)
- **Conceptos:** diversificación real (correlaciones que suben a 1 en las crisis), frontera
  eficiente, CAPM y beta, factores (value, momentum, quality, low-vol, size) y el zoológico de
  factores, risk parity, asignación estratégica vs táctica, rebalanceo, el factor risk-on/off
  (nuestro límite de heat por factor), beta vs alpha (la lección del exploratorio: +$12k que
  eran beta).
- **Lectura base:** *"Expected Returns"* (Ilmanen) — el mapa definitivo de qué paga y por qué;
  papers de AQR (gratis) sobre momentum y value.
- **Conexión:** L8 (cómo invierten los grandes); `cartera.py` (límites), `clasificador.py` (factores).
- **Checkpoint:** explicar por qué 4 posiciones "diversificadas" (tech+semis+emergentes+cobre)
  son UNA apuesta, y cómo nuestro límite por factor lo controla. Proponer una mejora y debatirla.

## Módulo 3.2 — Estrategias sistemáticas (el corazón del sistema)
- **Conceptos:** trend following (por qué funciona: sesgos conductuales + flujos), momentum
  cross-sectional vs time-series, mean reversion (cuándo sí: RSI2 en índices líquidos... y por qué
  a nosotros nos falló con costos), carry, estacionalidad (escepticismo), la rotación sectorial
  (nuestra nueva mesa), GTAA (Faber), dual momentum (GEM — por qué lo evaluamos y descartamos),
  capacity y decay de estrategias (el edge cripto que murió en 2025).
- **Lectura base:** *"Following the Trend"* (Clenow) + *"Dual Momentum"* (Antonacci) +
  *"Quantitative Momentum"* (Gray & Vogel).
- **Conexión:** `backtest/estrategia_v2.py` (v2 trend validada), `sistematicas.py` (Faber, GEM,
  rotación sectorial con sus números), L13, L14.
- **Checkpoint:** leer el código de `sistematicas.py` y explicar línea por línea cómo se evita
  el look-ahead (el `shift(1)`), cómo se cobran los costos, y por qué adoptamos rotación
  sectorial pero NO GEM (con los números: Sharpe 0,71 vs 0,59).

## Módulo 3.3 — Backtesting y validación (el método científico del trading)
- **Conceptos:** look-ahead bias, survivorship bias, data snooping/p-hacking, overfitting,
  train/test split, walk-forward, sensibilidad de parámetros, costos y slippage realistas,
  multiple testing (probar 12 combos y elegir 1), régimen-dependencia, forward test (paper),
  los criterios de go-live (nuestros gates), cuándo RETIRAR una estrategia viva.
- **Lectura base:** *"Advances in Financial Machine Learning"* (López de Prado, caps. de
  validación) + *"Evidence-Based Technical Analysis"* (Aronson, de nuevo — ahora entero).
- **Conexión:** L5, L7, L14 (el caso cripto ES este módulo aplicado); walk_forward.py; los
  documentos de criterios de go-live y las auditorías.
- **Checkpoint (el más importante del programa):** diseñar TÚ una estrategia simple, backtestearla
  con el framework (con ayuda del Tutor), pasarla por walk-forward, y escribir el veredicto
  honesto — aunque (especialmente si) dé negativo.

## Módulo 3.4 — Gestión de riesgo institucional
- **Conceptos:** VaR y sus críticas, expected shortfall, stress testing, límites por mesa/factor/
  instrumento (nuestro pod-shop), stop-outs escalonados, riesgo de contraparte y de custodia,
  riesgo operacional (fat fingers, órdenes viejas — nuestra lección AAPL del 25-jun), riesgo de
  liquidez (cripto/opciones ilíquidas), kill switches, el rol del CRO y el PODER DE VETO.
- **Lectura base:** *"The Most Important Thing"* (Marks) + memos de Howard Marks (gratis).
- **Conexión:** `riesgo_central.py` (asignación, drawdown, academy), heat real en USD,
  delta-notional; L3, L8.
- **Checkpoint:** simular ser el Gestor de Riesgo un día: leer el reporte, decidir qué mesa
  merece más/menos capital y defender el cambio con los datos del tablero.

## Módulo 3.5 — Psicología y finanzas conductuales
- **Conceptos:** sesgo de confirmación, aversión a la pérdida, anclaje, recencia, FOMO, revenge
  trading, disposición (vender ganadoras/aguantar perdedoras), overconfidence tras rachas,
  por qué los sistemas existen (protegernos de nosotros), disciplina de proceso vs resultado
  (un buen trade puede perder plata), journaling.
- **Lectura base:** *"Thinking, Fast and Slow"* (Kahneman) + *"The Psychology of Money"* (Housel).
- **Conexión:** L5; la mesa de debate (`agentes/debate.py` — alcista vs bajista vs riesgo);
  nuestro registro de operaciones con la columna "¿acertó la tesis?".
- **Checkpoint:** revisar el registro completo de paper trading e identificar en CADA operación
  qué sesgo nos podría haber golpeado sin el sistema. Debate final: "proceso vs resultado".

---

# NIVEL 4 — GESTOR DE FIRMA (dirigir el negocio)
*Equivalente a: lo que NO enseña el CFA — la operación real de un fondo. Objetivo: dirigir la
firma: capital, infraestructura, ejecución, medición, gobernanza y crecimiento.*

## Módulo 4.1 — Estructura y operación de una firma
- **Conceptos:** tipos de vehículo (cuenta propia, fondo de inversión privado, FIP chileno, AGF),
  prime broker vs retail broker (IBKR), custodia, NAV y valorización, fees (management/performance,
  high-water mark), auditoría, el stack operativo (front/middle/back office), nuestro modelo
  pod-shop (multi-mesa con riesgo central) vs single-manager.
- **Lectura base:** *"More Money Than God"* (Mallaby) — historia y estructura de los hedge funds.
- **Conexión:** L8; el registro de agentes (nuestra firma en miniatura: 16 agentes, 7 unidades).
- **Checkpoint:** dibujar el organigrama de nuestra "firma" y de una firma real equivalente;
  identificar qué roles ya cubre el sistema y cuáles faltarían con dinero de terceros.

## Módulo 4.2 — Ejecución, costos e infraestructura
- **Conceptos:** brokers y sus costos reales (comisión, spread, financiamiento de margen),
  slippage y TCA (transaction cost analysis), órdenes algorítmicas (VWAP/TWAP), colocación de
  órdenes grandes, APIs de ejecución, infraestructura 24/7 (nuestro VPS, crones, backups,
  modo degradado), redundancia de datos, y el principio: **los costos matan edges delgados**.
- **Conexión:** todo `deploy/` y `brokers/`; la lección RSI2 (edge comido por comisiones);
  la migración futura a IBKR.
- **Checkpoint:** calcular cuánto pagaríamos al año en costos con nuestra rotación de cartera
  actual en (a) Alpaca real, (b) IBKR — y decidir el broker con números.

## Módulo 4.3 — Medición de desempeño y atribución
- **Conceptos:** time-weighted vs money-weighted return, benchmark correcto por mesa, atribución
  de P&L (por equipo/factor/decisión — lo que hace nuestro reporte), alpha real vs beta disfrazada
  (la lección del exploratorio), track record auditable, GIPS (el estándar), reportes a inversionistas.
- **Conexión:** reporte diario completo, gates por mesa, equity_historico.csv, track exploratorio
  con "% sobre lo expuesto".
- **Checkpoint:** escribir la "carta trimestral a inversionistas" de nuestro sistema con los
  datos reales del trimestre (honesta: qué funcionó, qué no, qué cambiamos y por qué).

## Módulo 4.4 — Regulación, impuestos y ética (Chile + global)
- **Conceptos:** CMF y regulación de valores en Chile, administración de cartera de terceros
  (cuándo requiere licencia), impuestos a la ganancia de capital (Chile: acciones locales vs
  extranjeras, 107 LIR), estructura societaria para invertir (SpA de inversiones), lavado de
  activos y origen de fondos (UAF), insider trading, front-running, deberes fiduciarios.
- **Conexión:** los agentes legal/tributario del Grupo Cuevas (`/legal`, `/contable-financiero`)
  para profundizar con especialistas.
- **Checkpoint:** sesión conjunta con el agente tributario: diseñar la estructura óptima para
  operar los USD 10k reales (y luego más) desde Chile, y sus obligaciones.

## Módulo 4.5 — Historia de los mercados (el simulador de experiencia)
- **Conceptos y casos:** 1929 y la Gran Depresión, Nifty Fifty (1972), lunes negro 1987
  (portfolio insurance), Japón 1990, LTCM 1998 (genios apalancados), puntocom 2000, crisis 2008
  (crédito+liquidez), flash crash 2010, COVID 2020, la inflación 2022, cripto invierno 2022
  (Luna/FTX), y las burbujas de siempre (tulipanes→IA). Por cada caso: qué señales había, quién
  sobrevivió y por qué.
- **Lectura base:** *"Manias, Panics and Crashes"* (Kindleberger) + *"When Genius Failed"*
  (Lowenstein) + *"The Big Short"* (Lewis).
- **Conexión:** nuestros backtests INCLUYEN varios de estos períodos (la rotación sectorial pasó
  2008 con −15% vs −51% del mercado — ahora sabes por qué eso importa).
- **Checkpoint final del programa:** elegir una crisis, presentarla al Tutor como si fueras el
  CIO en ese momento: qué habrías visto en NUESTROS indicadores (régimen, VIX, medias, momentum),
  qué habría hecho cada mesa del sistema, y qué habrías decidido tú por encima del sistema.

---

## 📚 Biblioteca esencial (orden de compra sugerido)
| # | Libro | Nivel | Por qué |
|---|---|---|---|
| 1 | The Psychology of Money — Housel | 1 | El marco mental correcto, fácil de leer |
| 2 | A Random Walk Down Wall Street — Malkiel | 1 | Panorama completo + escepticismo sano |
| 3 | Fooled by Randomness — Taleb | 1 | Humildad estadística |
| 4 | Technical Analysis of Financial Markets — Murphy | 2 | La referencia técnica |
| 5 | The Intelligent Investor — Graham | 2 | La base del análisis fundamental |
| 6 | Option Volatility and Pricing — Natenberg | 2 | LA biblia de opciones |
| 7 | Expected Returns — Ilmanen | 3 | Qué paga en los mercados y por qué |
| 8 | Following the Trend — Clenow | 3 | Trend following con números honestos |
| 9 | Evidence-Based Technical Analysis — Aronson | 3 | Cómo validar sin engañarse |
| 10 | The Most Important Thing — Marks | 3 | Riesgo como lo piensa un maestro |
| 11 | Thinking, Fast and Slow — Kahneman | 3 | Los sesgos, del que ganó el Nobel por describirlos |
| 12 | More Money Than God — Mallaby | 4 | Cómo funcionan las firmas de verdad |
| 13 | Manias, Panics and Crashes — Kindleberger | 4 | 400 años de burbujas |
| 14 | When Genius Failed — Lowenstein | 4 | El apalancamiento mata hasta a los genios |

**Gratis y de primer nivel:** cartas de Buffett (berkshirehathaway.com) · memos de Howard Marks
(oaktreecapital.com) · papers de AQR (aqr.com) · "How the Economic Machine Works" (Dalio, YouTube)
· material de tastytrade (opciones) · Investopedia como diccionario de consulta.

---

## 🗺️ Ruta de progreso (checklist vivo)
- [ ] **N1.1** Mercados y jugadores
- [ ] **N1.2** Clases de activo
- [ ] **N1.3** Estados financieros
- [ ] **N1.4** Macro
- [ ] **N1.5** Riesgo y retorno
- [ ] **N2.1** Técnico serio
- [ ] **N2.2** Fundamental y valorización
- [ ] **N2.3** Sentimiento y flujos
- [ ] **N2.4** Opciones a fondo
- [ ] **N2.5** Futuros, FX y cripto
- [ ] **N3.1** Teoría de carteras
- [ ] **N3.2** Estrategias sistemáticas
- [ ] **N3.3** Backtesting y validación ⭐ (el más importante)
- [ ] **N3.4** Riesgo institucional
- [ ] **N3.5** Psicología
- [ ] **N4.1** Estructura de firma
- [ ] **N4.2** Ejecución y costos
- [ ] **N4.3** Desempeño y atribución
- [ ] **N4.4** Regulación e impuestos (con /legal y /contable-financiero)
- [ ] **N4.5** Historia de los mercados 🎓 (checkpoint final)

## Cómo se estudia cada día (rutina sugerida, 8-10 h)
1. **Mañana (mercado abierto):** leer la reco diaria + reporte y ANOTAR una pregunta o desacuerdo.
   Eso es material de debate del día.
2. **Bloque de estudio (3-4 h):** el módulo en curso — lectura + la lección L# correspondiente.
3. **Bloque práctico (2-3 h):** el checkpoint del módulo contra datos reales del sistema.
4. **Debate con el Tutor (`/inversiones`):** defender una posición; el Tutor ataca. Sin piedad.
5. **Cierre:** journaling — qué aprendiste, qué decisión del sistema hoy NO entendiste (eso marca
   el próximo hueco a estudiar).

> **Regla de oro del programa:** no se aprueba un módulo por leerlo, se aprueba por **defenderlo
> en debate y aplicarlo a una decisión real del sistema.** Así se forma el criterio de un gestor:
> no memorizando, sino decidiendo con las manos en la masa y un tutor que no te deja pasar una.
