# Lección 11 — Equipo de Cripto: vara alta + salud del proyecto

> Educamos la mesa de Cripto (22-jun). Es la más **frágil** del sistema: en el backtest honesto
> la cripto restaba (BTC −4R/0% win fue el peor). Por eso no la apagamos, pero le ponemos la
> **vara muy alta** y exigimos que el proyecto esté **sano**. Hoy opera en "modo Academy" (capital
> simbólico) hasta que demuestre un track record.

---

## El manual del equipo

**Qué opera:** las criptos grandes y líquidas (BTC, ETH, SOL, BNB, XRP, ADA, …). Solo **longs**
(comprar), nunca cortos (sin edge validado).

**Las DOS condiciones (ambas obligatorias):**
1. **Vara alta de tendencia (el CUÁNDO):** solo si **ADX ≥ 30** (tendencia muy fuerte, no cualquier
   subidita) **y** momentum de 3 meses **≥ +8%**. La mayoría de los días esto NO se cumple → ESPERAR.
   La disciplina es no comprar rebotes en mercado bajista (eso fue lo que sangró en el backtest).
2. **Salud del proyecto (el QUÉ):** `seleccion_cripto` chequea, con datos gratis de CoinGecko:
   - **Dilución futura (FDV/cap):** cuánta moneda queda por emitir. Alta = presión a la baja. Tope ~1,6.
   - **Desarrollo (commits GitHub 4 sem):** proyecto vivo vs abandonado. 0 commits = bandera roja.
   - **Liquidez (volumen/cap):** que se transe de verdad.
   - **Ranking de mercado:** top-50 (evitar micro-caps).

> Es el equivalente cripto de la "lista blanca de calidad" de Acciones: el fundamental define
> QUÉ cripto vale la pena, la tendencia define CUÁNDO. Ejemplos reales: **BNB** la rechaza por
> desarrollo muerto (su repo público no registra commits) + poca liquidez; **XRP** por dilución alta.

**Riesgo:** capital SIMBÓLICO (modo Academy del Riesgo central) hasta validar. Solo longs, sin apalancamiento.

## Ruta de educación (fases)
- **F1 — Vara alta + salud, solo BTC/ETH.** ✅ (filtro de salud construido)
- **F2 — On-chain real** (direcciones activas, flujos) — requiere Glassnode/Santiment (de pago); hoy
  usamos tokenomics + desarrollo de CoinGecko como proxy gratis.
- **F3 — Rotación BTC/alts** según el ciclo de mercado.

## Límites honestos
- **CoinGecko free rate-limita** fuerte el endpoint de fundamentales (solo ~3-5 monedas por corrida) →
  el filtro **acumula en cache** (`data/salud_cripto.json`) corrida a corrida; las que faltan usan su
  último dato conocido o pasan por defecto hasta tener dato. En el dashboard (panel del equipo Cripto)
  se ve cuáles son dato "vivo" vs "cache".
- **On-chain real** (lo que de verdad usan los fondos cripto) es de pago → por ahora, proxy gratis.
- El edge cripto es frágil: aunque pase los filtros, va con capital simbólico y vara alta.
