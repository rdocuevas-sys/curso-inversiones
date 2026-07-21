# 📚 Conceptos base de trading — Curso express (Lección 1)

> Documento vivo. Lo va alimentando el agente **Tutor**. Léelo sin prisa; cada vez que el sistema te recomiende algo, va a usar estas palabras y aquí tendrás el significado.

---

## 1. Los tipos de mercado (en qué se puede invertir)

| Mercado | Qué es | Riesgo | Por dónde empezamos |
|---|---|---|---|
| **Cripto (spot)** | Comprar la moneda real (BTC, ETH). 24/7. | Alto (volátil) | ✅ Fase 1 — ya tienes Binance |
| **Acciones / ETF** | Trozo de una empresa / canasta de empresas | Medio | Fase 2 (Alpaca demo) |
| **Forex** | Cambio entre monedas (EUR/USD) | Alto (apalancado) | Fase 2-3 |
| **Opciones** | Contrato: derecho a comprar/vender a un precio | Muy alto | Fase 3 (necesita broker especial) |
| **Futuros / índices** | Apuesta apalancada a un precio futuro | Muy alto | Más adelante |

---

## 2. Cómo se mira un precio

- **Vela (candle / OHLC):** resume un período (ej. 1 día). Tiene 4 datos: **O**pen (apertura), **H**igh (máximo), **L**ow (mínimo), **C**lose (cierre). Verde = subió, roja = bajó.
- **Volumen:** cuánto se transó. Mucho volumen = el movimiento es "de verdad" y hay con quién comprar/vender.
- **Liquidez:** qué tan fácil es entrar y salir sin mover el precio. BTC = muy líquido; una moneda chica = ilíquida (peligroso).
- **Timeframe (marco temporal):** la "lupa". 1 minuto = day trading; 1 día/semana = swing y posiciones largas.

---

## 3. Las tres formas de analizar (lo que harán tus agentes)

1. **Análisis Técnico** → mira el gráfico y patrones. *"El precio rebotó donde siempre rebota."* Indicadores: medias móviles, RSI (sobrecompra/sobreventa), MACD.
2. **Análisis Fundamental** → mira el valor real. En acciones: ganancias, deuda. En cripto: uso de la red, equipo, tokenomics.
3. **Análisis de Sentimiento** → mira el ánimo: noticias, X/Twitter, Reddit, índice de Miedo y Codicia. *"Todos están eufóricos = ojo, suele ser techo."*

Una buena recomendación combina las tres. Por eso tenemos un agente por cada una + un Orquestador que las junta.

---

## 4. Gestión de riesgo (LO MÁS IMPORTANTE — esto cuida tus $10.000)

- **Tamaño de posición (position sizing):** cuánto pones en UNA operación. Regla de oro para empezar: **arriesgar máximo 1-2% del capital por operación** (en $10k = $100-$200). Así, aunque te equivoques 10 veces seguidas, sigues vivo.
- **Stop-loss:** orden automática que cierra la posición si el precio cae hasta X. Es tu **paracaídas**. Sin stop-loss no se opera.
- **Take-profit:** lo contrario, cierra cuando ganaste lo planeado.
- **Relación Riesgo/Beneficio (R:R):** si arriesgas $100 para ganar $300, es 1:3. Buscamos ≥ 1:2.
- **Drawdown:** cuánto has bajado desde tu punto más alto. Si llegaste a $12k y bajaste a $9k, drawdown = -25%. Mide el dolor.
- **Apalancamiento (leverage):** operar con dinero prestado (x2, x10...). Multiplica ganancias **y pérdidas**. Con x10, una caída de 10% te liquida (pierdes todo lo de esa operación). 🚫 Al inicio: SIN apalancamiento.

---

## 5. Tipos de orden (cómo se compra/vende)

- **Market (a mercado):** compra YA al precio actual. Rápido, pero pagas un poco más.
- **Limit (límite):** "compra solo si baja a $X". Más barato, pero puede no ejecutarse.
- **Stop:** se activa al tocar un precio (se usa para el stop-loss).

---

## 6. Los costos (lo que te come la ganancia)

- **Comisión:** lo que cobra el exchange por operar (Binance ~0,1%).
- **Spread:** diferencia entre precio de compra y de venta.
- **Slippage:** te ejecutan a un precio peor que el visto (en mercados rápidos/ilíquidos).
- **Funding (en futuros):** pago periódico por mantener posición apalancada.
- 👉 Operar mucho (overtrading) = pagar muchas comisiones = perder por goteo. Menos es más.

---

## 7. Greeks de opciones (vistazo, lo veremos en Fase 3)

Las opciones se miden con letras griegas: **Delta** (cuánto se mueve la opción si el activo se mueve $1), **Theta** (cuánto pierde por el paso del tiempo), **Vega** (sensibilidad a la volatilidad), **Gamma** (qué tan rápido cambia el Delta). No te preocupes ahora; cuando lleguemos, el Estratega de Opciones te lo explica con ejemplos.

---

## 8. Paper trading (donde empezamos)

Operar con **dinero simulado** pero datos reales. Sirve para aprender y para probar si las recomendaciones del sistema funcionan, **sin arriesgar un peso**. Vamos a estar acá un par de semanas antes de tocar tus $10k.

---

### ✍️ Tu mini-glosario rápido
- **Long:** apostar a que sube. **Short:** apostar a que baja.
- **HODL:** mantener a largo plazo (cripto).
- **Bull (toro):** mercado al alza. **Bear (oso):** mercado a la baja.
- **ATH:** All Time High, máximo histórico.
- **DCA:** Dollar Cost Averaging, comprar de a poco en el tiempo para promediar precio.

> Próxima lección (02): cómo lee un gráfico el Analista Técnico, con el ejemplo real de BTC que ya bajamos.
