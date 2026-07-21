# Lección 6 — Opciones desde cero (qué son, costos y dónde se compran)

> Nace de la sesión del 20-jun-2026, cuando Raimundo preguntó por la "comisión" alta de las opciones.
> Lenguaje simple, ejemplos con números reales.

---

## 1. ¿Qué es una opción? (la idea de fondo)

Una opción es un **contrato que te da el DERECHO —no la obligación— de comprar o vender una acción a un precio fijo, antes de una fecha.** Pagas un dinerito por ese derecho (la "prima"). Si te conviene, lo usas; si no, lo dejas vencer y solo pierdes la prima.

**Analogía de la reserva:** imagina que un departamento cuesta $100.000. Le pagas al dueño $2.000 por una *reserva* que te deja comprarlo en $100.000 durante el próximo mes.
- Si el depto sube a $130.000, ejerces tu reserva: compras en 100 y vale 130 → ganaste, pagando solo $2.000 por el derecho.
- Si el depto baja a $90.000, no ejerces: dejas la reserva. Pierdes solo los $2.000, no el departamento.

Eso es una opción: **una reserva sobre el precio de una acción.** Tu pérdida máxima es lo que pagaste; tu ganancia puede ser grande.

---

## 2. Los dos tipos: CALL y PUT

- **CALL (compra)** = derecho a **COMPRAR** a un precio fijo. La compras cuando crees que la acción va a **SUBIR**.
- **PUT (venta)** = derecho a **VENDER** a un precio fijo. La compras cuando crees que la acción va a **BAJAR**.

Truco para recordar: **Call = subir / Put = caer** (la "p" de put y de "pa'bajo").

---

## 3. El vocabulario mínimo (5 palabras)

| Palabra | Qué es |
|---|---|
| **Strike** (precio de ejercicio) | El precio fijo al que tienes derecho a comprar/vender. |
| **Prima** (premium) | Lo que pagas por la opción. Es tu costo y tu pérdida máxima. |
| **Vencimiento** (expiration) | La fecha en que el contrato muere. |
| **Contrato** | 1 opción = **100 acciones**. Si la opción dice "$2,38", cuesta 2,38 × 100 = **$238**. |
| **ATM / ITM / OTM** | El strike vs el precio actual: At/In/Out of the money (en/dentro/fuera del dinero). |

---

## 4. Ejemplo con números (call de AAPL)

- AAPL cotiza a **$298**. Crees que va a subir.
- Compras **1 call**, strike **$300**, vence en **30 días**, prima **$5,00/acción → pagas $500** (×100).

**Escenario A — sube a $320 antes de vencer:**
Tu derecho a comprar en $300 algo que vale $320 vale al menos $20/acción = **$2.000**.
Pagaste $500 → ganancia ≈ **+$1.500** (300% sobre lo invertido). 🚀

**Escenario B — se queda en $295 al vencer:**
¿Para qué vas a comprar en $300 algo que vale $295? No ejerces. La opción **vence en cero**.
Pierdes los **$500** completos. 🔴

Esa es la asimetría de las opciones: **pierdes poco (la prima) o ganas mucho.** Pero ojo: lo más común es perder la prima, porque tienen que pasar varias cosas para ganar.

---

## 5. ¿Por qué se mueven TANTO en un día? (apalancamiento)

Con esos $500 controlas 100 acciones de $300 = **$30.000 de acción con $500.** Eso es apalancamiento: tu plata "manda" sobre 60 veces su valor.

Por eso, si la **acción** sube 1%, la **opción** puede subir 15-20%. Suena maravilloso... hasta que recuerdas que **funciona igual de fuerte para abajo.** El apalancamiento amplifica las dos direcciones.

---

## 6. Los COSTOS (lo que preguntaste: por qué es tan caro)

Hay **tres** costos, no uno. Esto es clave:

### a) Comisión del bróker (la chica)
Lo que te cobra la plataforma por la operación. En opciones de EE.UU. suele ser **~US$0,65 por contrato** (algunos $0). Es lo de menos.

### b) El diferencial compra/venta (spread) — ESTE es el grande, el del 10-14%
Toda opción tiene **dos precios a la vez**:
- **Bid** (lo que alguien paga por comprártela) — ej. $2,26
- **Ask** (lo que alguien pide por vendértela) — ej. $2,51

Tú **compras al ask (2,51)** y, si quisieras vender al instante, **vendes al bid (2,26)**. Esa diferencia de $0,25 —**el 10%**— se la queda el "creador de mercado" (market maker). Es como el cambio de divisas en el aeropuerto: te compran barato y te venden caro, y la diferencia es su negocio.

**¿Por qué en opciones es tan ancho (10-14%) y en la acción es casi cero (0,005%)?**
1. **Hay cientos de opciones por acción** (decenas de strikes × varias fechas). El volumen de compradores se reparte entre todas → cada una tiene **poca liquidez** → spread ancho. La acción, en cambio, es UNA sola y la negocian millones → spread minúsculo.
2. **El market maker corre más riesgo** con un instrumento apalancado y volátil → cobra más por arriesgarse.
3. En las opciones **muy líquidas** (SPY, QQQ, AAPL pegadas al precio) el spread es más angosto (1-3%). En las raras o lejanas, horrible.

👉 **Por eso una estrategia de comprar y vender rápido se hace casi imposible: cada ida y vuelta arranca perdiendo ~10% solo por el spread.**

### c) Theta: el desgaste por tiempo (un costo invisible)
La opción **pierde valor cada día solo porque pasa el tiempo**, aunque la acción no se mueva. Es la "reserva" derritiéndose: mientras más cerca del vencimiento, menos vale el derecho. Una opción que vence mañana puede perder **20-25% de su valor en un día.** Una que vence en 30-45 días pierde mucho menos (~1-2%/día). Por eso, si compras opciones, **das tiempo** (30-45 días), no compres las que vencen ya.

---

## 7. ¿Dónde se compran opciones?

Necesitas un **bróker que ofrezca opciones de EE.UU.** Desde Chile, las rutas realistas:

| Bróker | Para qué |
|---|---|
| **Interactive Brokers (IBKR)** | El estándar serio para Chile. Acciones + opciones + casi todo. Es el que apunta nuestro plan para dinero real (Fase 3). |
| **Tastytrade** | Especializado en opciones, muy didáctico (puede pedir más trámite desde Chile). |
| **Alpaca (paper)** | **¡Ya lo tenemos!** Nuestra cuenta de práctica tiene opciones nivel 3. Sirve para practicar GRATIS con dinero simulado, sin abrir nada. |

⚠️ Los brókers chilenos comunes (Fintual, Racional, bancos) **no** dan opciones de EE.UU.
✅ **Recomendación:** practicar primero en **paper (Alpaca)**; para real, **IBKR**, después de validar el paper trading.

---

## 8. Resumen en 6 frases

1. Una opción es una **reserva sobre el precio** de una acción: derecho, no obligación.
2. **Call** = apuestas a que sube · **Put** = apuestas a que baja.
3. 1 contrato = **100 acciones**; tu pérdida máxima como comprador es **la prima**.
4. Se mueven mucho por el **apalancamiento** (bueno y malo a la vez).
5. Costos: comisión chica + **spread grande (10-14%)** + **theta** (se derriten con el tiempo).
6. Se compran en brókers de EE.UU. (**IBKR** para real); nosotros **ya podemos practicar gratis en Alpaca paper.**

> Regla de oro del sistema: las opciones son para **amplificar una buena tesis de varios días** con riesgo definido (ej. *spread de débito*, 30-45 días) — **no** para cazar movimientos de minutos.
