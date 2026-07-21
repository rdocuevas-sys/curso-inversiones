# 🧾 Tipos de Órdenes — cómo se compra y se vende (Lección 4)

> Documento vivo del agente **Tutor**. Una "orden" es la instrucción que le das al broker. Elegir bien el tipo cambia el precio que pagas y tu tranquilidad. Ejemplos reales de la orden de AAPL que pusimos el 18-jun-2026.

---

## Las 3 órdenes básicas

### 1. Market (a mercado) 🏃
*"Cómprame YA, al precio que haya."*
- ✅ Se ejecuta al instante, seguro.
- ❌ Pagas el precio del momento (puede ser un poco peor de lo que viste = *slippage*).
- **Cuándo:** cuando entrar rápido importa más que el precio exacto.

### 2. Limit (límite) 🎯
*"Compra SOLO si el precio baja a $X o menos."* (o para vender: "solo si sube a $X o más")
- ✅ Controlas el precio: pagas lo que tú quieres o menos.
- ❌ Puede **no ejecutarse** si el precio no llega.
- **Cuándo:** cuando quieres comprar en una bajada a buen precio. *No entrar también es una decisión válida.*

> 🍎 **Hoy:** pusimos **Buy Limit a $291** en AAPL (estaba en $297). Le dijimos al broker: "espera a que baje a $291". Más barato = mejor R:R.

### 3. Stop 🛡️
*"Cuando el precio cruce $X, dispara una orden."*
- Se usa sobre todo para el **stop-loss**: una orden de **venta** que se activa si el precio cae a tu nivel, para cortar la pérdida.
- También existe el **stop de compra** (entrar cuando rompe al alza), más avanzado.

> 🍎 **Hoy:** el stop-loss de AAPL es un **Sell Stop a $283**. Si Apple cae ahí, vende solo y limita la pérdida a ~$144.

---

## Combinada: la orden BRACKET (la que armamos hoy) ⭐
Una **bracket** junta **3 órdenes en un paquete**: la compra + el stop-loss + la toma de ganancia. Es la forma profesional de operar porque **deja el trade cuidándose solo**.

```
        COMPRA (Buy Limit $291)
        ├── 🎯 Take Profit (Sell Limit $312)   ← si sube, ganas
        └── 🛡️ Stop Loss   (Sell Stop  $283)   ← si baja, te proteges
```

**Cómo funciona:**
1. Primero solo está activa la **compra**. Las otras dos quedan "en espera" (*held*).
2. Cuando la compra **se llena**, las dos hijas se activan automáticamente.
3. Es **OCO** (*One Cancels the Other*): si una se ejecuta, la otra **se cancela sola**.
   - Sube a $312 → vendes con ganancia, el stop se borra. 🎉
   - Baja a $283 → vendes con pérdida controlada, el objetivo se borra. 🛡️

👉 **No tienes que estar pendiente de la pantalla.** El trade se gestiona solo.

> ⚠️ **Dato práctico:** el ticket web simple de Alpaca **no** trae los campos de stop/take-profit. Para una bracket: o usas la opción "Advanced/Bracket" si aparece, o el sistema la coloca por API (con tu aprobación), o pones la compra y **después** del llenado agregas el Sell Stop a mano.

---

## Time in Force (¿cuánto dura la orden?)
- **Day:** vale solo por hoy; si no se ejecuta, se cancela al cierre.
- **GTC** (*Good Till Canceled*): queda viva hasta que se ejecute o la canceles tú. 👈 útil para órdenes límite que pueden tardar días.

> 🍎 **Hoy:** dejamos la bracket de AAPL en **GTC**, porque la entrada a $291 puede tardar en llegar (o no llegar).

---

## Errores típicos de principiante (evítalos)
- ❌ Comprar siempre a **market** por ansiedad → pagas de más una y otra vez.
- ❌ Poner una compra **sin** stop-loss "porque ahí va a rebotar seguro". (No hay "seguro".)
- ❌ Duplicar una orden sin darte cuenta → terminas con el doble de posición. *(Casi nos pasa hoy: revisa siempre tu lista de órdenes antes de enviar otra.)*
- ❌ Mover el stop "para darle más espacio" cuando va perdiendo → así una pérdida chica se vuelve enorme.

---

### ✍️ Mini-repaso
- **Market** = ya, a cualquier precio. **Limit** = a mi precio o mejor. **Stop** = se dispara al cruzar un nivel.
- **Bracket** = compra + stop + objetivo, todo junto y automático (OCO). Úsala siempre que puedas.
- **GTC** para órdenes límite que pueden tardar.

> Próxima lección (05): leer noticias y sentimiento sin que te manipulen (FOMO, miedo, codicia).
