# 🎓 Lección 15 — Multiple testing: por qué "1 de 7 siempre pasa"

**Caso real (12-jul-2026):** probamos la estrategia del video de Alex Ruiz (Donchian +
stop ATR + TP 3R) en 7 divisas con procedimiento honesto (elegir parámetros solo con el
70% inicial, juzgar con el 30% final). **Fallaron 6 de 7. Pasó GBP/USD.**
¿Encontramos un edge en la libra? **No.** Y saber por qué es una de las lecciones más
importantes del trading cuantitativo.

## La idea en una frase

**Si pruebas la misma idea en muchos lugares, el azar te va a regalar un "ganador"
aunque la idea no funcione en ninguno.**

## La intuición

Lanza 7 monedas y pregúntate: "¿alguna salió cara 4 veces seguidas?". Con una moneda
sería raro; con 7 intentos, es probable. Cada par de divisas es un "intento" más.
Con 7 pares probados, esperar ~1 falso positivo no es mala suerte: es la estadística
haciendo su trabajo.

## Cómo detectar al impostor

El "ganador" por azar suele delatarse. GBP/USD mostró las tres banderas rojas:

1. **Muestra chica:** 15 operaciones out-of-sample. Con n<30, las métricas son casi ruido
   (el propio LEEME del pack lo advertía).
2. **In-sample malo:** la config elegida PERDÍA en el tramo de entrenamiento (expR −0,05)
   y "ganó" en el test. Un edge real suele verse en ambos tramos; ganar solo en el test
   es la firma de la suerte.
3. **Sin vecindario:** los parámetros vecinos (stop ±25%) daban resultados malos.
   Un edge real vive en una MESETA de configuraciones parecidas; el azar vive en picos aislados.

## La regla práctica del sistema

- Cuantos más activos/configs pruebes, **más alto el listón** para creerle a un positivo.
- Un positivo aislado en N intentos exige confirmación independiente: otro período,
  otro mercado correlacionado, forward-test en vivo.
- Por eso nuestro pipeline valida con walk-forward multi-fold + meseta de parámetros +
  sub-períodos, y aun así exige forward-test antes de dinero real (ej.: Squeeze BTC 4h).

**Conexión con lecciones previas:** L5 (backtesting sin autoengaño), L7 (validar
estrategias), 14 (el método en acción con cripto). Este caso añade la pieza que faltaba:
el sesgo de probar en muchos lugares a la vez.
