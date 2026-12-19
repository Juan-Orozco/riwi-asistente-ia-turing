# Asistente de conocimiento Riwi · Entregable T2 · IA

Autor: Juan Esteban Orozco Gomez · Clan Turing · Trayecto 2 · T2.2 IA: diseño y criterio

**Chatbot publicado (abre sin pedir permiso):** https://riwi-codigo-con-fuentes.lovable.app

Chatbot en español para coders de Riwi, hecho con Lovable y conectado a un modelo de lenguaje a través de OpenRouter (`nvidia/nemotron-3.5-lightning:free`). Avisa siempre de que es una IA, cita fuentes y, si no tiene la información, lo dice en vez de inventar.

## Las cuatro partes del entregable
| Parte | Dónde |
|---|---|
| 1. Maquetado en HTML (antes de Lovable) | [`1-maquetado/index.html`](1-maquetado/index.html) (se abre en el navegador) |
| 2. Resumen de funciones y decisiones | [`2-resumen/RESUMEN.md`](2-resumen/RESUMEN.md) |
| 3. Conexión con OpenRouter (modelo indicado) | [`3-openrouter/`](3-openrouter/README.md) y [`chat.server.ts`](3-openrouter/src/lib/chat.server.ts) |
| 4. Chatbot publicado | https://riwi-codigo-con-fuentes.lovable.app |

## Seguridad
No hay API keys, contraseñas ni secretos en este repositorio. La clave de OpenRouter es un secreto del servidor (`OPENROUTER_API_KEY`) y nunca llega al navegador.
