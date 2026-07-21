# 🛡️ Gestión de Riesgo — cómo NO perder la cuenta (Lección 3)

> Documento vivo del agente **Tutor**. Esta es **la lección más importante de todas**. Los buenos traders no son los que más aciertan: son los que **pierden poco cuando se equivocan**. Aquí está la matemática que cuida tu plata.

---

## La verdad incómoda
Vas a equivocarte. Mucho. Hasta los mejores aciertan ~50% de las veces. Entonces, ¿cómo se gana? **Ganando más en los aciertos de lo que pierdes en los errores**, y **arriesgando poco por operación** para sobrevivir a las malas rachas.

---

## 1. La regla del 1-2% (sagrada)
**Nunca arriesgues más del 1-2% de tu capital en una sola operación.**

¿Por qué? Mira lo que pasa con una racha de 10 pérdidas seguidas:
- Arriesgando **2%** por trade → te queda ~82% del capital. Recuperable. 😌
- Arriesgando **20%** por trade → te queda ~11% del capital. Casi muerto. 💀

Con USD 10.000 → arriesgas máximo **USD 100–200 por operación**. Ojo: "arriesgar" NO es lo que inviertes, es **lo que pierdes si toca el stop**.

---

## 2. La fórmula del tamaño de posición (position sizing)
Esta es **la fórmula** que el sistema usa para decirte cuántas acciones comprar:

```
N° de acciones = (Capital × % de riesgo) ÷ (Precio de entrada − Precio de stop)
```

Vamos con el ejemplo **real de hoy (AAPL):**
- Capital: USD 10.000 · Riesgo: 1,5% = **USD 150**
- Entrada: $291 · Stop: $283 → riesgo por acción = **$8**
- Acciones = 150 ÷ 8 = **18,75 → 18 acciones**

Resultado: si Apple toca el stop, pierdes 18 × $8 = **$144** (≈1,4% del capital). **Controlado de antemano.** Esa es toda la magia: defines tu pérdida máxima ANTES de entrar.

> 💡 Truco mental: **primero decides dónde va el stop** (lo dice el gráfico: bajo el soporte). Recién entonces calculas cuántas acciones puedes comprar. Nunca al revés.

---

## 3. Relación Riesgo : Recompensa (R:R)
Antes de entrar, pregúntate: **¿cuánto puedo ganar vs cuánto puedo perder?**

```
R:R = (Objetivo − Entrada) ÷ (Entrada − Stop)
```

> 🍎 **AAPL hoy:** (312 − 291) ÷ (291 − 283) = 21 ÷ 8 = **2,6 : 1**
> Arriesgas $1 para ganar $2,6. ✅

**Regla del sistema: solo operamos con R:R ≥ 1,5 : 1.** Con eso, aunque aciertes solo 4 de cada 10 veces, **ganas plata igual**. Por eso el scanner castiga los setups de "R:R bajo" aunque la tendencia se vea linda (como USD/JPY hoy, pegado a su techo).

---

## 4. El stop-loss: tu paracaídas (innegociable)
- Es una **orden de venta automática** que cierra la posición si el precio cae a tu nivel.
- **Sin stop-loss NO se opera.** El Gestor de Riesgo del sistema **veta** cualquier recomendación sin stop, aunque todos los demás digan que sí.
- ¿Dónde se pone? Bajo el soporte y/o a 2×ATR (ver Lección 2). Nunca a un número "redondo y cómodo" sin lógica.

---

## 5. Drawdown — el medidor de dolor
Es cuánto has caído desde tu punto más alto.
- Llegaste a $12.000 y bajaste a $9.000 → drawdown = **−25%**.
- Importa porque recuperarse cuesta más de lo que parece: perder 50% exige **ganar 100%** solo para volver a empezar. Por eso la prioridad #1 es **no caer hondo**.

---

## 6. Sin apalancamiento (al inicio)
Operar con dinero prestado (x2, x10) multiplica ganancias **y pérdidas**. Con x10, una caída de 10% **te liquida**. 🚫

> ⚠️ Ojo con Alpaca: tu cuenta paper muestra "poder de compra USD 400.000" con solo $100.000 de efectivo. Eso es margen 4:1 (apalancamiento). **Lo ignoramos**: operamos solo con el efectivo real.

---

## El checklist antes de CADA operación
Marca los 6 o no entras:
- [ ] ¿La tendencia de fondo me acompaña? (técnico)
- [ ] ¿El R:R es ≥ 1,5 : 1?
- [ ] ¿Tengo un stop-loss con lógica (soporte / ATR)?
- [ ] ¿El tamaño de posición arriesga ≤ 2% del capital?
- [ ] ¿Sin apalancamiento?
- [ ] ¿Entiendo *por qué* entro? (si no lo sabes explicar, no entres)

---

### ✍️ Mini-repaso
- Define el **stop primero**, el tamaño **después**.
- Arriesga **1-2% máximo** por trade. Exige **R:R ≥ 1,5**.
- Sobrevivir > acertar. El que sigue en la mesa, gana.

> Próxima lección (04): **Tipos de órdenes** — market, limit, stop y la orden "bracket" que armamos hoy.
