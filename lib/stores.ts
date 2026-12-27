// Source: Primo commit 282120d86eae76217a63533bf6c8663c3a7b0c38, lib/stores.ts.
// Supreme-specific records marked owner-confirmed on 2026-10-18. See docs/REFERENCIAS.md.
const supremeConfirmedAt = "2026-10-18";
const supremeConfirmationSource = "Dados comerciais confirmados pelo proprietário em 18/10/2026";

export type Store = {
  slug: "brotas" | "itaigara" | "paralela";
  name: string;
  neighborhood: string;
  address: string;
  reference: string;
  phone: string;
  whatsapp: string;
  hours: string;
  mapsUrl: string;
  confirmedAt: string;
  confirmationSource: string;
};

export const stores: Store[] = [
  {
    slug: "brotas",
    name: "Supreme Colchões Brotas",
    neighborhood: "Brotas",
    address: "Av. Dom João VI, 487, Brotas, Salvador/BA, 40285-001",
    reference: "Próximo à sinaleira da Cruz da Redenção.",
    phone: "(71) 98135-4567",
    whatsapp: "(71) 98135-4567",
    hours: "Segunda a sexta, das 9h às 18h; sábado, das 9h às 14h. Domingos e feriados: não confirmados.",
    mapsUrl: "https://maps.app.goo.gl/9cGNhGPTH4yv7bJU8",
    confirmedAt: supremeConfirmedAt,
    confirmationSource: supremeConfirmationSource,
  },
  {
    slug: "itaigara",
    name: "Supreme Colchões Shopping Itaigara",
    neighborhood: "Itaigara",
    address: "Av. Antônio Carlos Magalhães, Shopping Itaigara, Loja 03, térreo, Salvador/BA, 41825-000",
    reference: "Entrada principal do Shopping Itaigara.",
    phone: "(71) 3019-9697",
    whatsapp: "(71) 99321-8905",
    hours: "Segunda a sábado, das 9h às 20h. Domingos e feriados: não confirmados.",
    mapsUrl: "https://maps.app.goo.gl/KwpGf1XEpwnELNcr5",
    confirmedAt: supremeConfirmedAt,
    confirmationSource: supremeConfirmationSource,
  },
  {
    slug: "paralela",
    name: "Supreme Colchões Shopping Paralela",
    neighborhood: "Paralela",
    address: "Av. Luís Viana Filho, 8544, Shopping Paralela, loja D108, piso L1, Salvador/BA",
    reference: "Em frente aos Correios.",
    phone: "(71) 3838-8535",
    whatsapp: "(71) 99321-8905",
    hours: "Segunda a sábado, das 9h às 22h; domingo, das 13h às 21h.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shopping+Paralela+Av.+Luis+Viana+Filho+8544+Salvador+BA",
    confirmedAt: "2026-12-26",
    confirmationSource: "Contatos, horário, piso e referência confirmados pelo proprietário em 26/12/2026; endereço e loja D108 conforme projeto da unidade.",
  },
];

export function getStore(slug: string) {
  return stores.find((store) => store.slug === slug);
}

