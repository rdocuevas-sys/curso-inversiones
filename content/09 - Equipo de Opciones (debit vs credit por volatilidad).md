# Lección 9 — Equipo de Opciones: comprar vs vender prima según la volatilidad

> Educamos la mesa de Opciones (22-jun). Idea central de los grandes (Jane Street, AQR):
> el edge en opciones es **chico, repetible y disciplinado**, con **riesgo siempre definido**.
> Y la jugada se **adapta a la volatilidad** (cara o barata), no es siempre la misma.

---

## El manual del equipo de Opciones

**Qué hace:** apuestas DIRECCIONALES (alcista/bajista) con **riesgo definido**, usando *spreads*
(dos patas) — nunca opciones sueltas de lotería ni intradía (la comisión + el desgaste de tiempo
*theta* + el desplome de volatilidad *IV crush* se comen el edge).

**Cuándo actúa:** sobre un nombre de **calidad** (idealmente de la lista blanca de Acciones) que
tenga una **señal direccional** clara. El equipo Técnico da la dirección; el de Opciones la
estructura.

**La decisión clave — ¿comprar o vender prima? Según el IV Rank:**
- **IV Rank** mide qué tan cara está la volatilidad HOY vs su último año (0 = lo más barata, 100 = lo más cara).
- **IV barata (Rank bajo o sin dato) → COMPRAR prima = DEBIT SPREAD.** Pagas un débito; ese débito es tu **pérdida máxima**. Ganas si el activo se mueve a favor. Ej.: comprar call 340 / vender call 375.
- **IV cara (Rank ≥ 50) → VENDER prima = CREDIT SPREAD.** Cobras un crédito por adelantado (esa es tu **ganancia máxima**); ganas si el activo NO se va en contra. Mayor probabilidad de acertar, pero ganas poco por trade y arriesgas más (R:R < 1). Ej. alcista: *bull put spread* (vender put 290 / comprar put 270).

> Por qué: cuando la volatilidad está cara, las primas están infladas → conviene ser el que VENDE
> (cobra caro el seguro). Cuando está barata, conviene COMPRAR. Es la disciplina de AQR aplicada a opciones.

**Strikes:** se eligen por **delta** (probabilidad aproximada de terminar dentro del dinero), no a ojo.
Debit: compra Δ~0,60 / vende Δ~0,30. Credit: vende Δ~0,30 / compra Δ~0,15 (ala de protección).

**Vencimiento:** 30-45 días (punto dulce: suficiente tiempo, sin que la theta queme demasiado).

**Liquidez obligatoria:** interés abierto ≥ 50 y spread bid/ask ≤ 15%. Si no, mejor operar la acción.

**Salidas:**
- Debit: tomar ~50-75% de la ganancia máxima; cerrar/rolar a ~21 DTE.
- Credit: tomar ~50% del crédito; cerrar si la pérdida llega a ~2× el crédito; gestionar a ~21 DTE.

**Riesgo:** el tamaño lo pone el **Riesgo central** (capital asignado a la mesa de Opciones). Riesgo siempre definido = la pérdida máxima se conoce de antemano.

---

## Ruta de educación (fases)
- **F1 — Debit spreads** (lo que ya estrenamos con el spread de GOOGL 340/380, op #5). ✅
- **F2 — IV Rank real: debit vs credit** — ya construido; se activa cuando el almacén acumule ~20+ días de IV (hoy cae a debit mientras junta histórico). 🔧
- **F3 — Gestión de rolado/cierre a 21 DTE** + afinar credit spreads.

## Límites honestos
- **No se puede backtestear** limpio gratis (no hay histórico de cadenas de opciones) → se valida con la investigación + paper, igual que la lista blanca.
- **El IV Rank necesita ~20+ días** de IV acumulada; el sistema ya la guarda día a día (`almacen.iv`), y mientras tanto el estratega cae a debit. En unas semanas, la decisión debit/credit se activa sola.

## Ejemplo real (hoy)
GOOGL alcista, 38 DTE, IV Rank acumulando → **DEBIT SPREAD CALL 340/375**, débito ~$1.412 (riesgo máx),
ganancia máx ~$2.088. Cuando haya histórico y la IV esté cara, el mismo pedido devolvería un *bull put
credit spread* en vez del debit.
