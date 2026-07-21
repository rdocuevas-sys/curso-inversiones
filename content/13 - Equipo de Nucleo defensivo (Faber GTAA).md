# Lección 13 — Equipo de Núcleo defensivo (Faber GTAA)

> Educamos la mesa de Núcleo (22-jun). Es la más distinta de todas: **mecánica, sin discreción,
> de largo plazo.** Su trabajo no es ganarle al mercado, sino **no quebrar en las caídas grandes.**

---

## El manual del equipo

**Qué opera:** una cesta de ETF amplios y baratos que cubren el mundo: **SPY** (acciones EE.UU.),
**QQQ** (tecnología), **IWM** (small caps), **EFA** (desarrollados ex-EE.UU.), **EEM** (emergentes),
**TLT** (bonos del Tesoro), **GLD** (oro).

**La regla (Faber GTAA, una sola y mecánica):**
- Una vez al mes, para cada ETF: **¿el precio está por encima de su media móvil de 10 meses?**
  - **Sí → TENER** el ETF.
  - **No → a CAJA** (vender, quedarse en efectivo, protegido).
- El capital se reparte **equiponderado** entre los que se tienen. Lo demás, en caja rindiendo.

**Por qué funciona** (validado, 33 años): no predice nada; solo **se sale de lo que está cayendo**.
Resultado del backtest: Sharpe 0,70, **caída máxima ~-12% vs -51%** de comprar y mantener. Gana menos
en años buenos, pero **te protege en los cracks** — esa es su misión. Es el "ancla" defensiva del sistema.

**Diferencias con las otras mesas:**
- No usa técnico fino, ni fundamental, ni sentimiento: **solo precio vs su media de 10 meses.**
- No es swing ni intradía: **horizonte de meses**, una revisión al mes.
- No necesita "vara alta" ni filtros de calidad: la propia regla de la media ya es el filtro.

**Riesgo:** es de los más seguros (se va a caja cuando hay peligro). Las 6 órdenes ETF se colocaron
en Alpaca paper (op #4) y están vivas.

## Ruta de educación (fases)
- **F1 — Los 6-7 ETF base, equiponderados.** ✅ (señal en el dashboard, panel del equipo Núcleo)
- **F2 — Ranking por momentum:** tener solo el top-N de los que están sobre su media (más selectivo).
- **F3 — Más clases de activo** (oro ya está; sumar bonos cortos, internacional, etc.).

## Lectura en vivo
En el dashboard (panel del equipo Núcleo) se ve, ETF por ETF: precio, su media de 10 meses, la
distancia, y si toca **TENER** o **CAJA** este mes. Cuando un ETF cruza bajo su media, la próxima
revisión mensual lo manda a caja.
