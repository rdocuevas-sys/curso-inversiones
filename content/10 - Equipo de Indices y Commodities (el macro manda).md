# Lección 10 — Equipo de Índices & Commodities: el macro manda

> Educamos la mesa de Índices & Commodities (22-jun). Dato importante: en TODOS nuestros
> backtests honestos, **el edge más fuerte estuvo acá** (SPY, QQQ, Oro, Plata, EEM) — más que
> en las acciones sueltas. Por eso este equipo merece su propia disciplina.

---

## El manual del equipo

**Qué opera:** índices bursátiles (SPY, QQQ, IWM, EEM, EFA) y metales/materias primas (Oro,
Plata, Cobre). Instrumentos amplios, líquidos, que se mueven por fuerzas MACRO.

**Estrategia:** la misma de tendencia que Acciones (régimen alcista + ADX≥25 + no-extendido,
salida trailing), pero la confirma una **lectura macro** — porque acá no hay "balances de empresa":
lo que mueve estos activos es el **dólar, las tasas y el apetito de riesgo**.

**El lector macro (su 'research' propio):** `macro.regimen_indices()` combina:
- **Dólar** (índice DTWEXBGS de FRED): fortaleciéndose / debilitándose / lateral.
- **Tasa del Tesoro a 10 años** (DGS10 de FRED): subiendo / bajando / estable.
- **Risk-on / risk-off** (VIX, el "índice del miedo"): risk-on (VIX bajo) = apetito por riesgo.

Y de ahí saca un **sesgo por tipo de instrumento**:
| Instrumento | Le gusta… | Lo castiga… |
|---|---|---|
| **Índices EE.UU.** (SPY/QQQ) | risk-on | risk-off |
| **Emergentes** (EEM) | dólar débil + risk-on | dólar fuerte |
| **Oro** | dólar débil / tasas bajando / risk-off (refugio) | dólar fuerte + tasas subiendo |
| **Cobre** (industrial) | risk-on / crecimiento | risk-off |

> Idea clave: **no pelear contra el macro.** Comprar un índice en risk-off, o emergentes con el
> dólar disparado, o oro con tasas subiendo fuerte, es nadar contra la corriente. El lector macro
> es el filtro de "¿está el viento a favor?".

**Riesgo:** el tamaño lo pone el Riesgo central (capital asignado a la mesa).

## Ruta de educación (fases)
- **F1 — Tendencia limpia** en los grandes (SPY/QQQ, Oro), confirmada por el macro. ✅ (lector macro listo)
- **F2 — Usar el sesgo macro como filtro** en la señal (hoy es informativo; wirearlo al scanner es el próximo paso).
- **F3 — Rotación** entre índices y metales según el ciclo (risk-on → índices/cobre; risk-off → oro).

## Ejemplo real (hoy)
Lectura macro: **dólar lateral, tasa 10y 4,49% estable, risk-on (VIX 17,2)** → **índices EE.UU. y
cobre favorables**; emergentes y oro neutrales. O sea: si aparece una señal de tendencia en SPY/QQQ,
el viento macro está a favor; en oro, hoy es neutral.

## Nota honesta
El lector macro hoy es **informativo** (se ve en el dashboard, panel del equipo Índices). Falta
**wirearlo como filtro** dentro de la señal del scanner (F2) — igual que ya hicimos con el dólar
para la mesa de Divisas. Es el próximo paso para que el macro no solo informe, sino que decida.
