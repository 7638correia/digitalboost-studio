import { z } from "zod";
import { budgets, websiteTypes } from "./services";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Indica o teu nome.").max(80, "O nome é demasiado longo."),
  email: z.string().trim().max(160, "O email é demasiado longo.").email("Indica um email válido."),
  company: z.string().trim().max(120, "O nome da empresa é demasiado longo.").optional().default(""),
  websiteType: z.enum(websiteTypes, { message: "Escolhe o tipo de website." }),
  budget: z.enum(budgets, { message: "Escolhe um orçamento estimado." }),
  message: z
    .string()
    .trim()
    .min(20, "Descreve o projeto em pelo menos 20 caracteres.")
    .max(3000, "A descrição é demasiado longa (máx. 3000 caracteres)."),
  consent: z.literal(true, { message: "É necessário aceitar a política de privacidade." }),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const serviceToType: Record<string, (typeof websiteTypes)[number]> = {
  "websites-profissionais": "Website profissional",
  "landing-pages": "Landing page",
  "negocios-locais": "Website para negócio local",
  "marcas-e-empresas": "Website para marca/empresa",
  "design-ui-ux": "Design UI/UX",
  redesign: "Redesign de website existente",
  "otimizacao-manutencao": "Manutenção / otimização",
  integracoes: "Integração / funcionalidade à medida",
};
