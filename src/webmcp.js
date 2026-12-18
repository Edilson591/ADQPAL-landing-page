var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
// As versões experimentais da API usam interfaces diferentes.
export function registerWebMcp() {
    const tool = {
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
        execute: () => __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            return ({
                resumo: ((_b = (_a = document.querySelector("footer .footer__description")) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.trim()) || "",
                paginas: Array.from(document.querySelectorAll('footer nav[aria-label="Links institucionais"] a'))
                    .filter((link) => link.origin === window.location.origin)
                    .map((link) => { var _a; return ({ titulo: ((_a = link.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || "", url: link.href }); }),
            });
        }),
    };
    try {
        const manager = window.toolManager;
        const context = document.modelContext;
        const legacyContext = navigator.modelContext;
        let registration;
        if (typeof (manager === null || manager === void 0 ? void 0 : manager.registerTool) === "function") {
            const { name, execute } = tool, naturalLanguageProperties = __rest(tool, ["name", "execute"]);
            registration = manager.registerTool({ name, execute, naturalLanguageProperties });
        }
        else if (typeof (context === null || context === void 0 ? void 0 : context.registerTool) === "function") {
            registration = context.registerTool(tool);
        }
        else if (typeof (legacyContext === null || legacyContext === void 0 ? void 0 : legacyContext.registerTool) === "function") {
            registration = legacyContext.registerTool({
                name: tool.name,
                description: tool.description,
                inputSchema: tool.inputSchema,
                annotations: tool.annotations,
                execute: () => __awaiter(this, void 0, void 0, function* () {
                    return ({
                        content: [{ type: "text", text: JSON.stringify(yield tool.execute()) }],
                    });
                }),
            });
        }
        else {
            return;
        }
        Promise.resolve(registration).catch(() => { });
    }
    catch (_a) {
        // Uma API experimental indisponível não deve impedir o carregamento do site.
    }
}
