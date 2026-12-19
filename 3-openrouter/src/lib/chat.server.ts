import { extractSources, type AskResult } from "./chat-shared";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_MODEL = "nvidia/nemotron-3.5-lightning:free";

const SYSTEM_PROMPT =
  "Eres el asistente de conocimiento de Riwi para coders de programación. Responde solo con información que puedas respaldar; cita la fuente (módulo y tema) cuando exista. Si no tienes la información, di claramente que no la tienes y no inventes cifras, nombres, fechas ni enlaces. Responde breve y en español.";

// Instrucción de formato para poder mostrar la línea "Fuentes: …" bajo cada respuesta.
const FORMAT_HINT =
  'Formato: termina siempre con una última línea que empiece por "Fuentes:" seguida de las fuentes citadas (módulo y tema), o "Fuentes: ninguna" si no citaste ninguna.';

const GENERIC_ERROR =
  "Lo siento, no pude obtener una respuesta en este momento. Inténtalo de nuevo en unos segundos.";

/** Modelo en uso: variable OPENROUTER_MODEL o el modelo por defecto. */
export function currentModel(): string {
  const configured = process.env["OPENROUTER_MODEL"]?.trim();
  return configured ? configured : DEFAULT_MODEL;
}

export type HistoryMessage = { role: "user" | "assistant"; content: string };

/** Pone las instrucciones al inicio del primer mensaje del usuario. */
export function mergeInstructions(
  instructions: string,
  messages: HistoryMessage[],
): HistoryMessage[] {
  const first = messages.findIndex((m) => m.role === "user");
  if (first === -1) return [{ role: "user", content: instructions }, ...messages];
  return messages.map((m, i) =>
    i === first ? { ...m, content: `${instructions}\n\nPregunta: ${m.content}` } : m,
  );
}

export async function askOpenRouter(messages: HistoryMessage[]): Promise<AskResult> {
  // La clave vive SOLO como secreto del servidor (OPENROUTER_API_KEY). Nunca en el código.
  const apiKey = process.env["OPENROUTER_API_KEY"];
  if (!apiKey) {
    console.error("[chat] Falta el secreto OPENROUTER_API_KEY");
    return {
      ok: false,
      error:
        "El asistente todavía no está configurado. Avisa a la persona responsable e inténtalo más tarde.",
    };
  }
  const model = currentModel();
  try {
    const instructions = `${SYSTEM_PROMPT}\n\n${FORMAT_HINT}`;
    const call = (body: { role: string; content: string }[]) =>
      fetch(OPENROUTER_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "Asistente de conocimiento Riwi",
        },
        body: JSON.stringify({ model, temperature: 0.2, messages: body }),
        signal: AbortSignal.timeout(45_000),
      });

    let response = await call([{ role: "system", content: instructions }, ...messages]);
    if (response.status === 400) {
      // Algunos modelos no admiten mensaje de sistema: se reintenta una vez con las
      // instrucciones dentro del primer mensaje del usuario.
      const detail = (await response.clone().text()).slice(0, 500);
      if (/system|developer instruction/i.test(detail)) {
        console.warn(`[chat] ${model} no admite mensaje de sistema; se incluye en el primer mensaje`);
        response = await call(mergeInstructions(instructions, messages));
      }
    }
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 500);
      console.error(`[chat] OpenRouter respondió ${response.status}: ${detail}`);
      if (response.status === 429) {
        return {
          ok: false,
          error:
            "El asistente está recibiendo muchas preguntas ahora mismo. Espera un momento y vuelve a intentarlo.",
        };
      }
      if (response.status === 401 || response.status === 402 || response.status === 403 || response.status === 404) {
        return {
          ok: false,
          error:
            "El asistente no está disponible por un problema de configuración. Avisa a la persona responsable.",
        };
      }
      return { ok: false, error: GENERIC_ERROR };
    }
    const payload = (await response.json()) as {
      choices?: { message?: { content?: unknown } }[];
    };
    const content = payload.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
      console.error("[chat] Respuesta vacía de OpenRouter");
      return { ok: false, error: GENERIC_ERROR };
    }
    const { body, sources } = extractSources(content);
    return { ok: true, text: body || content.trim(), sources, model };
  } catch (error) {
    console.error("[chat] Error al llamar a OpenRouter", error);
    return { ok: false, error: GENERIC_ERROR };
  }
}
