# Resumen de funciones y decisiones · Asistente de conocimiento Riwi

Autor: Juan Esteban Orozco Gomez · Clan Turing · Trayecto 2 · IA: diseño y criterio

## Qué hace el asistente
- Responde preguntas sobre el material del curso en una interfaz de chat.
- Muestra la **fuente** de cada respuesta (módulo y semana).
- Guarda un historial de conversaciones por persona.
- Usa un modelo de lenguaje conectado a través de **OpenRouter** (modelo indicado en `3-openrouter/README.md`).

## Decisión 1 · Uso por varios usuarios
- Cada visitante recibe una **sesión propia**: el historial se guarda por sesión y nunca se mezcla con el de otra persona.
- El historial lateral solo lista las conversaciones de esa sesión; el botón «Nueva conversación» abre un hilo vacío.
- La API key del modelo **vive solo en el servidor** (variable de entorno / secreto de la plataforma), nunca en el navegador, para que ningún usuario pueda verla ni gastar el cupo.
- Se limita la longitud de cada pregunta (500 caracteres) y la frecuencia de envío por visitante (1 mensaje cada 5 s y 10 por minuto), para que una persona no deje sin servicio a las demás. **Limitación conocida:** este límite de frecuencia se aplica en el navegador; una persona con conocimientos técnicos podría saltárselo. Mejora pendiente: límite también en el servidor.
- No se piden ni se almacenan datos personales; la pantalla recuerda no compartir contraseñas ni datos sensibles.

## Decisión 2 · Aviso de que se está usando IA
- Banner amarillo fijo, siempre visible bajo el encabezado: «Estás hablando con una inteligencia artificial, no con una persona. Puede equivocarse…».
- Cada mensaje del asistente lleva la etiqueta **IA**.
- Pie del chat con el recordatorio «La IA puede cometer errores».

## Decisión 3 · Evitar que presente datos inventados como hechos
- El asistente debe responder **solo con información que pueda respaldar** y citar la fuente (módulo y tema).
- El mensaje de sistema le indica: «Si no tienes la información, di claramente que no la tienes y no inventes cifras, nombres, fechas ni enlaces» (código en `3-openrouter/src/lib/chat.server.ts`).
- Si no hay fuente, la interfaz muestra «Fuentes: ninguna encontrada» y el asistente declina en lugar de adivinar. **Probado en el chatbot publicado:** al preguntar «¿Cuánto gana un desarrollador junior en Riwi?» respondió que no tiene información y mostró «Fuentes: ninguna encontrada».
- Limitación conocida: por ahora el asistente no tiene cargados los contenidos de Riwi, así que declina casi todo; es el comportamiento seguro hasta añadir fuentes reales.
- Temperatura baja (0.2) para reducir respuestas creativas en datos factuales.
- Las respuestas se presentan como orientación, con invitación a verificar en la fuente citada.

## Modelo elegido
Ver `3-openrouter/README.md` (modelo, motivo de la elección y cómo se configura sin exponer secretos).

## Contenido del entregable
1. `1-maquetado/index.html`: interfaz construida antes de Lovable (conversación, campo de pregunta y aviso de IA).
2. `2-resumen/RESUMEN.md`: este documento.
3. `3-openrouter/`: configuración de la conexión con OpenRouter (sin API keys).
4. Enlace público del chatbot publicado: ver `README.md` de la raíz.
