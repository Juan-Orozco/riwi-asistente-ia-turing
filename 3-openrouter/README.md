# Conexión con OpenRouter

- **Plataforma:** Lovable (interfaz React + función de servidor en Lovable Cloud).
- **Proveedor de modelos:** OpenRouter (`https://openrouter.ai/api/v1/chat/completions`).
- **Modelo en uso:** `nvidia/nemotron-3.5-lightning:free` (NVIDIA Nemotron 3.5 Lightning, gratuito). Se muestra en el encabezado del chatbot.
- **Temperatura:** 0.2 (respuestas más estables en datos factuales).
- **Por qué este modelo:** empecé con `meta-llama/llama-3.3-70b-instruct:free`, pero OpenRouter respondió que la versión gratuita ya no estaba disponible. Probé `google/gemma-4-31b-it:free`, que devolvió «temporalmente limitado» (Google AI Studio). Elegí Nemotron 3.5 Lightning porque era gratuito, tenía 100 % de disponibilidad en los últimos 30 minutos y respondió bien en español.
- **Cambiar de modelo:** se define con la variable de servidor `OPENROUTER_MODEL`; si no existe, se usa el modelo por defecto del código.

## Seguridad: sin secretos en este repositorio
La API key de OpenRouter se guarda **solo** como secreto del servidor `OPENROUTER_API_KEY` en Lovable Cloud. El código la lee con `process.env["OPENROUTER_API_KEY"]` (ver `src/lib/chat.server.ts`) y nunca llega al navegador. Este repositorio y el .zip no contienen ninguna clave.

## Archivos
- `src/lib/chat.server.ts`: función de servidor que llama a OpenRouter (modelo, temperatura, prompt de sistema, manejo de errores, línea «Fuentes:»).
- `prompt-lovable.txt`: prompt con el que se generó la aplicación en Lovable.

## Nota
El proyecto completo (interfaz y resto de archivos) vive en Lovable y está publicado en el enlace público indicado en el `README.md` de la raíz. Aquí se incluye la parte que documenta la conexión con OpenRouter.
