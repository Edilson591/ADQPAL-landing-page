type Schema = Record<string, unknown>;

type Tool = {
  name: string;
  description: string;
  inputSchema: Schema;
  outputSchema: Schema;
  annotations: { readOnlyHint: boolean };
  execute: () => Promise<{ resumo: string; paginas: { titulo: string; url: string }[] }>;
};

type ChromeContext = { registerTool: (tool: Tool) => Promise<unknown> | void };
type LegacyContext = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: Schema;
    annotations: { readOnlyHint: boolean };
    execute: () => Promise<{ content: { type: "text"; text: string }[] }>;
  }) => Promise<unknown> | void;
};
type DraftManager = {
  registerTool: (tool: {
    name: string;
    execute: Tool["execute"];
    naturalLanguageProperties: Omit<Tool, "name" | "execute">;
  }) => Promise<unknown> | void;
};

// As versões experimentais da API usam interfaces diferentes.
export function registerWebMcp() {
  const tool: Tool = {
    name: "consultar_paginas_institucionais",
    description: "Consulta a apresentação pública da ADQPAL e os links para informações institucionais, contato e proposta de termos de uso.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    outputSchema: {
      type: "object",
      properties: {
        resumo: { type: "string" },
        paginas: {
          type: "array",
          items: {
            type: "object",
            properties: { titulo: { type: "string" }, url: { type: "string" } },
            required: ["titulo", "url"],
          },
        },
      },
      required: ["resumo", "paginas"],
    },
    annotations: { readOnlyHint: true },
    execute: async () => ({
      resumo: document.querySelector("footer .footer__description")?.textContent?.trim() || "",
      paginas: Array.from(document.querySelectorAll<HTMLAnchorElement>('footer nav[aria-label="Links institucionais"] a'))
        .filter((link) => link.origin === window.location.origin)
        .map((link) => ({ titulo: link.textContent?.trim() || "", url: link.href })),
    }),
  };

  try {
    const manager = (window as Window & { toolManager?: DraftManager }).toolManager;
    const context = (document as Document & { modelContext?: ChromeContext }).modelContext;
    const legacyContext = (navigator as Navigator & { modelContext?: LegacyContext }).modelContext;
    let registration: Promise<unknown> | void;
    if (typeof manager?.registerTool === "function") {
      const { name, execute, ...naturalLanguageProperties } = tool;
      registration = manager.registerTool({ name, execute, naturalLanguageProperties });
    } else if (typeof context?.registerTool === "function") {
      registration = context.registerTool(tool);
    } else if (typeof legacyContext?.registerTool === "function") {
      registration = legacyContext.registerTool({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        annotations: tool.annotations,
        execute: async () => ({
          content: [{ type: "text", text: JSON.stringify(await tool.execute()) }],
        }),
      });
    } else {
      return;
    }
    Promise.resolve(registration).catch(() => {});
  } catch {
    // Uma API experimental indisponível não deve impedir o carregamento do site.
  }
}
