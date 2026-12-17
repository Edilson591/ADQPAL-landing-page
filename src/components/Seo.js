import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const origin = "https://adqpal.org";
const pages = {
    "/": {
        path: "/",
        title: "ADQPAL | Apoio e cuidado em São Miguel dos Campos",
        description: "Conheça a ADQPAL, associação de São Miguel dos Campos dedicada ao apoio a pessoas com dependência química e doenças psiquiátricas e suas famílias.",
    },
    "/contato": {
        path: "/contato",
        title: "Contato | ADQPAL",
        description: "Entre em contato com a ADQPAL em São Miguel dos Campos: endereço, telefone, WhatsApp, e-mail e horário de atendimento.",
    },
    "/termos-de-uso": {
        path: "/termos-de-uso",
        title: "Termos de uso | ADQPAL",
        description: "Conheça a proposta de termos de uso do site da ADQPAL, sujeita à aprovação da associação.",
    },
    "/institucional/quemsomos": {
        path: "/institucional/quemsomos",
        title: "Quem somos | ADQPAL",
        description: "Conheça a história e os objetivos da ADQPAL, associação filantrópica de São Miguel dos Campos, Alagoas.",
    },
    "/institucional/oquefazemos": {
        path: "/institucional/oquefazemos",
        title: "O que fazemos | ADQPAL",
        description: "Saiba como a ADQPAL atua no tratamento e na prevenção da dependência química e de doenças psiquiátricas, apoiando pacientes e famílias.",
    },
    "/institucional/gestaoeadministracao": {
        path: "/institucional/gestaoeadministracao",
        title: "Gestão e administração | ADQPAL",
        description: "Conheça a gestão e a administração da ADQPAL em São Miguel dos Campos.",
    },
    "/institucional/doacao": {
        path: "/institucional/doacao",
        title: "Faça uma doação | ADQPAL",
        description: "Conheça as formas de doar e apoiar o trabalho da ADQPAL em São Miguel dos Campos.",
    },
    "/transparencia/prestacao-de-contas": {
        path: "/transparencia/prestacao-de-contas",
        title: "Prestação de contas | ADQPAL",
        description: "Consulte as informações de prestação de contas da ADQPAL.",
    },
    "/transparencia/documentos-institucionais": {
        path: "/transparencia/documentos-institucionais",
        title: "Documentos institucionais | ADQPAL",
        description: "Acesse os documentos institucionais da ADQPAL, incluindo seu estatuto e certificados.",
    },
    "/comunicacao/servicos": {
        path: "/comunicacao/servicos",
        title: "Exames e serviços | ADQPAL",
        description: "Conheça os exames, atendimentos, ações e campanhas apresentados pela ADQPAL.",
        service: true,
    },
    "/comunicacao/programas": {
        path: "/comunicacao/programas",
        title: "Programas | ADQPAL",
        description: "Conheça os programas apresentados pela ADQPAL.",
    },
    "/comunicacao/programas/paf": {
        path: "/comunicacao/programas/PAF",
        title: "Plano de Assistência Familiar | ADQPAL",
        description: "Conheça o Plano de Assistência Familiar (PAF), convênio voltado à assistência à saúde de trabalhadores e dependentes.",
        service: true,
    },
    "/comunicacao/galeria-de-fotos": {
        path: "/comunicacao/galeria-de-fotos",
        title: "Galeria de fotos | ADQPAL",
        description: "Veja fotos das ações e das dependências da ADQPAL.",
    },
    "/comunicacao/galeria-de-fotos/fazer-o-bem": {
        path: "/comunicacao/galeria-de-fotos/fazer-o-bem",
        title: "Fazer o Bem Sem Olhar a Quem | ADQPAL",
        description: "Veja fotos da ação solidária Fazer o Bem Sem Olhar a Quem da ADQPAL.",
    },
    "/comunicacao/galeria-de-fotos/luta-aedes-aegypti": {
        path: "/comunicacao/galeria-de-fotos/luta-aedes-aegypti",
        title: "Luta contra o Aedes aegypti | ADQPAL",
        description: "Veja fotos da campanha de conscientização contra o Aedes aegypti da ADQPAL.",
    },
    "/comunicacao/galeria-de-fotos/dependencias": {
        path: "/comunicacao/galeria-de-fotos/dependencias",
        title: "Dependências | Galeria ADQPAL",
        description: "Veja fotos das dependências da ADQPAL em São Miguel dos Campos.",
    },
};
export function getSeo(pathname) {
    const key = pathname.replace(/\/+$/, "").toLowerCase() || "/";
    const page = pages[key];
    if (!page)
        return null;
    const url = origin + page.path;
    const graph = [
        {
            "@type": "Organization",
            "@id": `${origin}/#organization`,
            name: "Associação dos Dependentes Químicos e Portadores de Doenças Psiquiátricas de São Miguel dos Campos",
            alternateName: "ADQPAL",
            url: `${origin}/`,
            sameAs: ["https://instagram.com/adqpa.lsmc"],
            telephone: "+55 82 99163-6096",
            email: "associacaoadpaloficial@gmail.com",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Praça Dr José Inácio, 173",
                addressLocality: "São Miguel dos Campos",
                addressRegion: "AL",
                addressCountry: "BR",
            },
        },
        {
            "@type": "WebSite",
            "@id": `${origin}/#website`,
            url: `${origin}/`,
            name: "ADQPAL",
            publisher: { "@id": `${origin}/#organization` },
            inLanguage: "pt-BR",
        },
        {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: page.title,
            description: page.description,
            isPartOf: { "@id": `${origin}/#website` },
            about: { "@id": `${origin}/#organization` },
            inLanguage: "pt-BR",
        },
    ];
    if (page.service)
        graph.push({
            "@type": "Service",
            name: page.title.replace(" | ADQPAL", ""),
            description: page.description,
            url,
            provider: { "@id": `${origin}/#organization` },
        });
    return Object.assign(Object.assign({}, page), { url, jsonLd: { "@context": "https://schema.org", "@graph": graph } });
}
export default function Seo() {
    const { pathname } = useLocation();
    useEffect(() => {
        var _a;
        const page = getSeo(pathname);
        document.title = (page === null || page === void 0 ? void 0 : page.title) || "Página não encontrada | ADQPAL";
        const description = document.querySelector('meta[name="description"]');
        if (description)
            description.content =
                (page === null || page === void 0 ? void 0 : page.description) || "Página não encontrada no site da ADQPAL.";
        const robots = document.querySelector('meta[name="robots"]');
        if (robots)
            robots.content = page ? "index, follow" : "noindex, follow";
        let canonical = document.querySelector('link[rel="canonical"]');
        if (page) {
            if (!canonical) {
                canonical = document.createElement("link");
                canonical.rel = "canonical";
                document.head.appendChild(canonical);
            }
            canonical.href = page.url;
        }
        else
            canonical === null || canonical === void 0 ? void 0 : canonical.remove();
        (_a = document.getElementById("seo-jsonld")) === null || _a === void 0 ? void 0 : _a.remove();
        if (!page)
            return;
        const script = document.createElement("script");
        script.id = "seo-jsonld";
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(page.jsonLd);
        document.head.appendChild(script);
        return () => {
            script.remove();
        };
    }, [pathname]);
    return null;
}
