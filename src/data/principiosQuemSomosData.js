import { jsx as _jsx } from "react/jsx-runtime";
import { CheckCircle, Eye, Shield, Target } from "lucide-react";
export const principiosQuemSomos = [
    {
        icon: _jsx(Target, { color: "#38A973", size: 32 }),
        title: "Missão",
        description: "Promover ações para a atenção integral à saúde da população, com qualidade, por meio de redes de atenção resolutivas, gestão eficiente dos recursos e desenvolvimento regional.",
    },
    {
        icon: _jsx(Eye, { color: "#38A973", size: 32 }),
        title: "Visão",
        description: "Ser reconhecida pelo cidadão por promover ações e serviços públicos em saúde, assistência social e educação de maneira eficiente e comprometida com o bem-estar da população.",
    },
    {
        icon: _jsx(Shield, { color: "#38A973", size: 32 }),
        title: "Valores",
        Listvalues: [
            { icon: _jsx(CheckCircle, { color: "#38A973", size: 16 }), subTitle: "Compromisso com a saúde" },
            { icon: _jsx(CheckCircle, { color: "#38A973", size: 16 }), subTitle: "Eficiência e qualidade" },
            { icon: _jsx(CheckCircle, { color: "#38A973", size: 16 }), subTitle: "Desenvolvimento regional" },
            { icon: _jsx(CheckCircle, { color: "#38A973", size: 16 }), subTitle: "Bem-estar comunitário" },
            { icon: _jsx(CheckCircle, { color: "#38A973", size: 16 }), subTitle: "Transparência e ética" }
        ],
    },
];
