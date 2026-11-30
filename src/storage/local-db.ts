export type IssuePriority = "Baixa" | "Média" | "Alta" | "Crítica";
export type ModalKind = "mileage" | "issue" | "service" | "component" | "quote" | "fuel" | null;

export type AppState = {
  schemaVersion: 1;
  vehicle: {
    manufacturer: string;
    model: string;
    trim: string;
    year: number;
    engine: string;
    fuelType: string;
    transmission: string;
    color: string;
    wheels: string;
    restorationGoal: string;
    currentMileage: number | null;
    mileageUpdatedAt: string | null;
  };
  issues: Array<{ id: string; title: string; subsystem: string; priority: IssuePriority; description: string; status: string; detectedAt: string; estimatedCost?: number; actualCost?: number }>;
  services: Array<{ id: string; date: string; mileage: number; type: string; provider: string; description: string; partsCost: number; laborCost: number; otherCost: number; total: number; issueId: string }>;
  components: Array<{ id: string; name: string; subsystem: string; manufacturer: string; partNumber: string; installedAt: string; installedAtMileage: number; expectedLifeKm: number; expectedLifeMonths: number; intervalSource: string; condition: string }>;
  quotes: Array<{ id: string; issueId: string; provider: string; receivedAt: string; validUntil: string; partsCost: number; laborCost: number; otherCost: number; warranty: string; duration: string; status: string }>;
  fuel: Array<{ id: string; date: string; mileage: number; liters: number; pricePerLiter: number; total: number; fuelType: string; station: string; fullTank: boolean }>;
  library: Array<{ id: string; category: string; title: string; content: string }>;
  timeline: Array<{ id: string; date: string; title: string; description: string }>;
  media: Array<{ id: string; date: string; title: string; description: string; src: string; category: string }>;
  settings: { reducedMotion: boolean; demoMode: boolean; lastBackupAt: string | null };
};

export const marco1State: AppState = {
  schemaVersion: 1,
  vehicle: {
    manufacturer: "Chevrolet",
    model: "Kadett",
    trim: "GLS",
    year: 1994,
    engine: "1.8 EFI (Família II) • 1800 cm³ • 98 cv no documento",
    fuelType: "Gasolina",
    transmission: "Não confirmado",
    color: "Branca",
    wheels: "Originais GM aro 14, liga leve prata, desenho de cinco raios, tampas centrais originais com logotipo Chevrolet",
    restorationGoal: "Restaurar mantendo o máximo possível da originalidade, priorizando confiabilidade e segurança antes da estética.",
    currentMileage: 528574,
    mileageUpdatedAt: "2026-07-23T12:00:00.000Z",
  },
  issues: [
    { id: "diag-fumaca-oleo", title: "Fumaça azulada e pequeno consumo de óleo", subsystem: "Motor", priority: "Alta", description: "Fumaça azulada ou azul-esbranquiçada na partida a frio, some após algum tempo e reaparece acima de aproximadamente 3000 rpm. Há pequeno consumo de óleo, fuligem preta no escapamento e cheiro de óleo queimado. Hipóteses: retentores de válvula, PCV com falha/obstrução, mistura rica, sensor de temperatura da injeção, TPS irregular. Nada confirmado sem testes.", status: "Em análise", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-arrefecimento", title: "Revisar arrefecimento completo", subsystem: "Arrefecimento", priority: "Crítica", description: "Sistema trabalhou por bastante tempo com água comum. Há histórico de vazamento, reservatório de expansão antigo/manchado e necessidade de inspeção antes de receber fluido definitivo. Planejado: trocar reservatório de expansão e reservatório do lavador, limpar circuito e revisar vazamentos.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-engasgos", title: "Engasgadas ocasionais", subsystem: "Motor", priority: "Alta", description: "Investigar ignição, corpo de borboleta, alimentação, sensores, conectores oxidados, TPS e leitura de temperatura da injeção.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-marcador-temperatura", title: "Marcador de temperatura exige diagnóstico", subsystem: "Elétrica", priority: "Alta", description: "Ponto de diagnóstico: sensor, chicote, conector e painel. Não registrar como diagnóstico fechado sem teste.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-marcador-combustivel", title: "Marcador de combustível passa do cheio", subsystem: "Elétrica", priority: "Média", description: "Marcador de combustível ultrapassa a indicação de cheio. Diagnosticar boia, aterramento, chicote e instrumento.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-ruido-metalico", title: "Estalo ou ruído metálico em aceleração forte", subsystem: "Motor", priority: "Média", description: "Sintoma observado sob aceleração forte. Hipóteses ainda abertas: coxins desgastados, detonação/avanço, folgas ou interferências. Registrar teste de compressão e leak-down futuramente se necessário.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-eletrica-painel", title: "Iluminação do painel praticamente toda queimada", subsystem: "Elétrica", priority: "Média", description: "Grande parte da elétrica funciona, mas a iluminação do painel está praticamente toda queimada.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-lavador", title: "Reservatório do lavador rachado", subsystem: "Carroceria", priority: "Baixa", description: "Reservatório do lavador do para-brisa está rachado/furado. Planejada substituição pelo proprietário junto da revisão do arrefecimento.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-rodas-oem", title: "Restaurar rodas originais GM", subsystem: "Carroceria", priority: "Baixa", description: "Rodas originais GM aro 14, cinco raios, prata, com tampas centrais originais. Há marcas de uso, pequenos danos de borda, pintura cansada e oxidação superficial; sem trincas visíveis nas imagens. Recuperáveis por restauração estética.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
    { id: "diag-acabamento-interno", title: "Revisar acabamento interno e painel", subsystem: "Interior", priority: "Baixa", description: "Volante desgastado, alguns acabamentos ausentes, borrachas de pedal compradas, tapetes comprados, friso lateral e presilhas comprados.", status: "Aberta", detectedAt: "2026-07-23", estimatedCost: 0 },
  ],
  services: [
    { id: "svc-compras-pos-marco1", date: "2026-07-26", mileage: 528574, type: "Compra pós-Marco 1", provider: "Fornecedores diversos", description: "Produtos de limpeza, detalhamento, ferramentas, conectores elétricos e consumíveis comprados após o Marco 1.", partsCost: 274.44, laborCost: 0, otherCost: 0, total: 274.44, issueId: "" },
    { id: "svc-marco1-bateria-zetta", date: "2026-07-23", mileage: 528574, type: "Compra/instalação anterior ao Marco 1", provider: "Zetta", description: "Bateria Zetta 60 Ah instalada e funcional. Terminais com sinais leves de oxidação superficial.", partsCost: 390, laborCost: 0, otherCost: 0, total: 390, issueId: "" },
    { id: "svc-compra-inicial", date: "2026-07-22", mileage: 528574, type: "Compra anterior ao Marco 1", provider: "Fornecedores diversos", description: "Pacote inicial de peças e materiais: ignição, filtros, tintas, tapetes, presilhas, luz de placa, friso lateral e borrachas de pedal.", partsCost: 675.37, laborCost: 0, otherCost: 0, total: 675.37, issueId: "" },
  ],
  components: [
    { id: "part-bateria-zetta-60ah", name: "Bateria Zetta 60 Ah", subsystem: "Elétrica", manufacturer: "Zetta", partNumber: "60 Ah", installedAt: "2026-07-23", installedAtMileage: 528574, expectedLifeKm: 0, expectedLifeMonths: 24, intervalSource: "Marco 1: instalada e funcional; valor R$ 390,00; observar oxidação leve nos terminais", condition: "Instalada" },
    { id: "part-velas", name: "Velas de ignição", subsystem: "Motor", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "2026-07-23", installedAtMileage: 528574, expectedLifeKm: 20000, expectedLifeMonths: 0, intervalSource: "Registro anterior consolidado no Marco 1", condition: "Instalada" },
    { id: "part-cabos", name: "Cabos de vela", subsystem: "Motor", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "2026-07-23", installedAtMileage: 528574, expectedLifeKm: 40000, expectedLifeMonths: 0, intervalSource: "Registro anterior consolidado no Marco 1", condition: "Instalada" },
    { id: "part-tampa-distribuidor", name: "Tampa do distribuidor", subsystem: "Motor", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "2026-07-23", installedAtMileage: 528574, expectedLifeKm: 40000, expectedLifeMonths: 0, intervalSource: "Registro anterior consolidado no Marco 1", condition: "Instalada" },
    { id: "part-rotor", name: "Rotor do distribuidor", subsystem: "Motor", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "2026-07-23", installedAtMileage: 528574, expectedLifeKm: 40000, expectedLifeMonths: 0, intervalSource: "Registro anterior consolidado no Marco 1", condition: "Instalada" },
    { id: "part-filtro-combustivel", name: "Filtro de combustível", subsystem: "Motor", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 10000, expectedLifeMonths: 12, intervalSource: "Item comprado para revisão preventiva", condition: "Comprado" },
    { id: "part-filtro-ar", name: "Filtro de ar", subsystem: "Motor", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 10000, expectedLifeMonths: 12, intervalSource: "Item comprado para revisão preventiva", condition: "Comprado" },
    { id: "part-tinta-argenta", name: "Tinta prata GM Argenta", subsystem: "Carroceria", manufacturer: "GM Argenta", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Material comprado para restauração das rodas", condition: "Comprado" },
    { id: "part-verniz", name: "Verniz automotivo", subsystem: "Carroceria", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Material comprado para acabamento", condition: "Comprado" },
    { id: "part-tinta-alta-temp", name: "Tintas alta temperatura preta e vermelha", subsystem: "Carroceria", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Material comprado para restauração visual", condition: "Comprado" },
    { id: "part-tinta-vitral", name: "Tinta vitral laranja", subsystem: "Carroceria", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Material comprado para detalhes estéticos", condition: "Comprado" },
    { id: "part-placa-iluminacao", name: "Luz de placa", subsystem: "Elétrica", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Item comprado para revisão elétrica/painel", condition: "Comprado" },
    { id: "part-tapetes", name: "Tapetes", subsystem: "Interior", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Item comprado para acabamento interno", condition: "Comprado" },
    { id: "part-grampos-frisos", name: "Presilhas/grampos de acabamento", subsystem: "Carroceria", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Item comprado para montagem externa", condition: "Comprado" },
    { id: "part-friso-lateral", name: "Friso lateral", subsystem: "Carroceria", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Item comprado para manter aparência OEM", condition: "Comprado" },
    { id: "part-borrachas-pedais", name: "Borrachas dos pedais", subsystem: "Interior", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Item comprado para acabamento e segurança", condition: "Comprado" },
    { id: "part-limpa-contato", name: "Limpa-contato", subsystem: "Elétrica", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 18,90", condition: "Comprado" },
    { id: "part-kit-conectores", name: "Kit 1.077 conectores elétricos 2,8/4,8/6,3 mm", subsystem: "Elétrica", manufacturer: "Não informado", partNumber: "2,8 mm / 4,8 mm / 6,3 mm", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 53,47", condition: "Comprado" },
    { id: "part-alumax", name: "Alumax Desincrustante Ácido Vonixx 1,5 L", subsystem: "Carroceria", manufacturer: "Vonixx", partNumber: "1,5 L", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 29,89; usar no processo de restauração das rodas", condition: "Comprado" },
    { id: "part-limpa-estofados", name: "Limpa-estofados e carpetes concentrado 2 L", subsystem: "Interior", manufacturer: "Não informado", partNumber: "2 L", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 24,99", condition: "Comprado" },
    { id: "part-pulverizador", name: "Pulverizador manual", subsystem: "Ferramentas", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 24,50", condition: "Comprado" },
    { id: "part-chave-vela-cinta", name: "Chave de vela e cinta para filtro de óleo", subsystem: "Ferramentas", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 48,90", condition: "Comprado" },
    { id: "part-kit-pinceis", name: "Kit com 5 pincéis para limpeza automotiva", subsystem: "Ferramentas", manufacturer: "Não informado", partNumber: "5 peças", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compra pós-Marco 1: R$ 11,99", condition: "Comprado" },
    { id: "part-microfibra-luva", name: "Pano de microfibra e luva de lavagem", subsystem: "Limpeza", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compras pós-Marco 1: microfibra R$ 20,00; luva R$ 8,90", condition: "Comprado" },
    { id: "part-abracadeiras-desengripante", name: "Abraçadeiras plásticas e óleo desengripante", subsystem: "Consumíveis", manufacturer: "Não informado", partNumber: "Não informado", installedAt: "", installedAtMileage: 0, expectedLifeKm: 0, expectedLifeMonths: 0, intervalSource: "Compras pós-Marco 1: abraçadeiras R$ 12,90; desengripante R$ 20,00", condition: "Comprado" },
  ],
  quotes: [],
  fuel: [],
  library: [
    { id: "lib-marco-1", category: "Marco", title: "Marco 1 — Base consolidada", content: "Data: 23/07/2026. O Marco 1 passa a ser a base consolidada do prontuário. Atualizações futuras devem ser tratadas como pós-Marco 1; quando solicitado resumo de novidades, listar apenas fatos posteriores ao Marco 1." },
    { id: "lib-identificacao", category: "Documentação", title: "Identificação consolidada", content: "Chevrolet/GM Kadett GLS 1994/1994, branco, gasolina, 1.8 EFI, 1800 cm³, potência declarada 98 cv, particular, passageiro automóvel, lotação 5 pessoas, Joinville/SC. Identificadores como placa, RENAVAM, chassi, motor, CRV e código de segurança devem ser tratados como sensíveis e mascarados na interface." },
    { id: "lib-filosofia", category: "Projeto", title: "Filosofia da restauração", content: "Prioridade absoluta: confiabilidade, segurança, mecânica, elétrica, acabamento e, por último, estética. A restauração deve preservar originalidade sempre que possível." },
    { id: "lib-estado-geral-marco1", category: "Estado geral", title: "Condição no Marco 1", content: "Veículo funcionando e rodando, pneus em bom estado, bateria nova instalada, grande parte da elétrica funcionando e preservação razoável de elementos originais." },
    { id: "lib-motor", category: "Motor", title: "Motor 1.8 EFI Família II", content: "Motor liga normalmente. Há pequeno consumo de óleo, fumaça azulada/azul-esbranquiçada na partida e acima de 3000 rpm, fuligem preta no escapamento, engasgos ocasionais e ruído metálico sob aceleração forte. Hipóteses abertas: retentores de válvula, PCV, mistura rica, sensor de temperatura, TPS e coxins." },
    { id: "lib-oleo-original", category: "Manual técnico", title: "Etiqueta original de óleo", content: "Óleos recomendados na etiqueta GM: SAE 15W-40, SAE 20W-40 ou SAE 20W-50; classificação API-SF ou API-SG. Uso severo: troca a cada 4.000 km ou 3 meses. Uso normal: 10.000 km ou 6 meses. Uso severo inclui marcha lenta prolongada, anda-e-para, percursos curtos abaixo de 6 km, poeira/areia e reboque." },
    { id: "lib-plaqueta-pesos", category: "Manual técnico", title: "Plaqueta de pesos", content: "Plaqueta GM no cofre: peso bruto total 1.515 kg; eixo dianteiro 815 kg; eixo traseiro 720 kg; peso bruto total combinado 2.515 kg." },
    { id: "lib-arrefecimento", category: "Fluidos", title: "Plano para arrefecimento", content: "Uso prolongado de água comum e histórico de vazamento. Reservatório de expansão antigo/manchado e reservatório do lavador rachado. Troca planejada pelo proprietário; inspecionar e limpar o circuito antes de fluido definitivo." },
    { id: "lib-rodas-restauro", category: "Rodas", title: "Roteiro de restauração das rodas OEM", content: "Limpeza pesada, Alumax com enxágue abundante, lixa 320 só em falhas/riscos profundos, 400 para uniformizar, 600 para preparação, primer para alumínio, 800 leve se necessário, tinta prata e verniz. 1200/1500 d'água só para correção fina. Evitar lixas 80/120 e preservar formato original." },
    { id: "lib-plaquetas-limpeza", category: "Conservação", title: "Limpeza de plaquetas e etiquetas", content: "Plaquetas e etiquetas originais aparentam preservadas. Não repintar. Limpar suavemente com pincel macio, detergente neutro, APC suave e cotonete. Evitar abrasivos fortes e aplicação direta de produtos agressivos." },
    { id: "lib-financeiro-marco1", category: "Financeiro", title: "Financeiro consolidado", content: "Total anterior ao Marco 1: R$ 1.065,37, sendo R$ 675,37 de compras iniciais e R$ 390,00 da bateria Zetta 60 Ah. Compras pós-Marco 1: R$ 274,44. Total geral acumulado: R$ 1.339,81." },
    { id: "lib-combustivel", category: "Uso", title: "Abastecimento", content: "Planejamento: usar somente gasolina aditivada e postos de confiança." },
    { id: "lib-manual", category: "Manual técnico", title: "Acervo preservado", content: "CRLV preservado, manual Chevrolet original, manual de garantia e revisões original, etiqueta original de óleo, plaquetas originais no cofre, rodas GM originais aro 14 e tampas centrais originais com logotipo Chevrolet." },
  ],
  timeline: [
    { id: "hist-base", date: "2026-07-22", title: "Prontuário inicial criado", description: "Central alimentada com dados do Kadett GLS 1994: quilometragem, sintomas, peças compradas, pendências e filosofia de restauração." },
    { id: "hist-compra", date: "2026-07-22", title: "Pacote inicial de peças comprado", description: "Velas, cabos, tampa e rotor do distribuidor, filtros, tintas, verniz, tapetes, frisos, grampos, luz de placa e borrachas dos pedais. Investimento: R$ 675,37." },
    { id: "hist-marco-1", date: "2026-07-23", title: "Marco 1 — Base inicial consolidada", description: "Base consolidada com documentação, plaquetas, rodas originais, bateria nova, sintomas, planejamento técnico e total anterior de R$ 1.065,37." },
    { id: "hist-fotos-marco-1", date: "2026-07-26", title: "Acervo fotográfico do Marco 1", description: "Fotos registradas do Kadett, rodas originais, bateria Zetta, plaquetas e etiqueta de óleo. Documentos com identificadores sensíveis ficam apenas como dados mascarados." },
    { id: "hist-compras-pos-marco1", date: "2026-07-26", title: "Compras pós-Marco 1 registradas", description: "Produtos de limpeza/detalhamento, ferramentas, conectores elétricos e consumíveis. Total pós-Marco 1: R$ 274,44. Total geral acumulado: R$ 1.339,81." },
  ],
  media: [
    { id: "media-roda-original-gm", date: "2026-07-26", title: "Roda original GM aro 14", description: "Roda de liga leve cinco raios com tampa central Chevrolet; marcas de uso e oxidação superficial, recuperável por restauração estética.", src: "/marco-1/roda-original-gm.jpeg", category: "Rodas" },
    { id: "media-kadett-noite", date: "2026-07-26", title: "Kadett em registro noturno", description: "Registro externo do veículo funcionando/rodando, mantendo aparência OEM branca com frisos e para-choques pretos.", src: "/marco-1/kadett-noite-frontal.jpeg", category: "Veículo" },
    { id: "media-kadett-garagem", date: "2026-07-26", title: "Kadett na garagem", description: "Registro frontal/lateral do Chevrolet Kadett GLS branco; estado geral preservado, com foco em confiabilidade antes da estética.", src: "/marco-1/kadett-garagem-frente.jpeg", category: "Veículo" },
    { id: "media-bateria-zetta", date: "2026-07-26", title: "Bateria Zetta 60 Ah", description: "Bateria instalada e funcional; observar sinais leves de oxidação superficial nos terminais.", src: "/marco-1/bateria-zetta-60ah.jpeg", category: "Elétrica" },
    { id: "media-plaqueta-pesos", date: "2026-07-26", title: "Plaqueta GM de pesos", description: "Peso bruto total 1.515 kg; eixo dianteiro 815 kg; eixo traseiro 720 kg; total combinado 2.515 kg.", src: "/marco-1/plaqueta-pesos.jpeg", category: "Documentação" },
    { id: "media-plaqueta-arrefecimento", date: "2026-07-26", title: "Plaqueta do sistema de arrefecimento", description: "Etiqueta original orientando verificação de nível no reservatório e tampa fechada somente com motor frio.", src: "/marco-1/plaqueta-arrefecimento.jpeg", category: "Arrefecimento" },
    { id: "media-etiqueta-oleo", date: "2026-07-26", title: "Etiqueta GM de óleo lubrificante", description: "Recomenda SAE 15W-40, SAE 20W-40 ou SAE 20W-50; API-SF/API-SG; intervalos de 4.000 km/3 meses em uso severo e 10.000 km/6 meses em uso normal.", src: "/marco-1/etiqueta-oleo-gm.jpeg", category: "Manual técnico" },
  ],
  settings: { reducedMotion: false, demoMode: false, lastBackupAt: null },
};

const marco2Date = "2026-11-30";
const oilDate = "2026-11-28";

const marco2Expenses = [
  { id: "svc-marco2-oleo-filtro", date: oilDate, type: "Preventiva", description: "Troca de óleo ACDelco 20W-50 (4 L, R$ 150,02) e filtro ACDelco (R$ 27,00). Próxima troca aos 546.000 km ou em 28/05/2027, o que ocorrer primeiro.", total: 177.02, match: /oleo.*filtro|filtro.*oleo/ },
  { id: "svc-marco2-sensor-painel", date: marco2Date, type: "Compra do Marco 2", description: "Sensor de temperatura do painel", total: 42.06, match: /sensor.*temperatura.*painel/ },
  { id: "svc-marco2-cts", date: marco2Date, type: "Compra do Marco 2", description: "Sensor de temperatura da injeção (CTS)", total: 45.01, match: /cts|sensor.*temperatura.*injecao/ },
  { id: "svc-marco2-respiro", date: marco2Date, type: "Compra do Marco 2", description: "Mangueira do respiro do motor", total: 35.91, match: /mangueira.*respiro/ },
  { id: "svc-marco2-fusiveis", date: marco2Date, type: "Compra do Marco 2", description: "Fusíveis automotivos", total: 23.24, match: /fusiv|fusive/ },
];

const marco2IssueDetails: Record<string, string> = {
  "diag-arrefecimento": "Marco 2: a ventoinha voltou a funcionar. A perda de água do arrefecimento continua pendente e tem prioridade crítica.",
  "diag-engasgos": "Marco 2: houve melhora da marcha lenta seguida de novas falhas. Persistem engasgos, falta de resposta do acelerador e luz da injeção intermitente. Há suspeita de falha elétrica sob carga, ainda a confirmar.",
  "diag-fumaca-oleo": "Marco 2: a mangueira do respiro foi substituída e houve melhora significativa da fumaça. Investigar a fumaça em alta velocidade.",
  "diag-marcador-temperatura": "Marco 2: funcionamento do marcador de temperatura recuperado.",
};

const marco2Issues: AppState["issues"] = [
  { id: "diag-correia-dentada", title: "Correia dentada sem histórico", subsystem: "Motor", priority: "Crítica", description: "Confirmar histórico ou programar a substituição preventiva.", status: "Aberta", detectedAt: marco2Date },
  { id: "diag-instalar-filtro-combustivel", title: "Instalar filtro de combustível", subsystem: "Motor", priority: "Alta", description: "Filtro já comprado e contabilizado. Instalação pendente.", status: "Aberta", detectedAt: marco2Date },
  { id: "diag-identificar-motor", title: "Identificar o motor instalado", subsystem: "Motor", priority: "Média", description: "Há suspeita de substituição do motor. Identificação a confirmar.", status: "Aberta", detectedAt: marco2Date },
  { id: "diag-bujao-carter", title: "Bujão do cárter danificado", subsystem: "Motor", priority: "Média", description: "Revisar o bujão e a vedação na manutenção do cárter.", status: "Aberta", detectedAt: marco2Date },
  { id: "diag-ar-quente", title: "Recuperar o ar quente", subsystem: "Interior", priority: "Média", description: "Diagnosticar o sistema de aquecimento da cabine.", status: "Aberta", detectedAt: marco2Date },
];

function normalizeText(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function applyInitialMarco2(state: AppState): AppState {
  if (state.timeline?.some(({ id }) => id === "hist-marco-2")) return state;

  const includesExpense = (amount: number, match: RegExp) => state.services.some(
    (entry) => entry.date > "2026-07-23" && entry.date <= marco2Date && Math.round(entry.total * 100) === Math.round(amount * 100) && match.test(normalizeText(entry.description)),
  );
  const hasOil = includesExpense(150.02, /oleo/);
  const hasFilter = includesExpense(27, /filtro.*oleo|filtro.*acdelco/);
  const services: AppState["services"] = [];
  for (const expense of marco2Expenses) {
    if (state.services.some(({ id }) => id === expense.id) || includesExpense(expense.total, expense.match)) continue;
    const isOilChange = expense.date === oilDate;
    const total = isOilChange
      ? ((hasOil ? 0 : 15002) + (hasFilter ? 0 : 2700)) / 100
      : expense.total;
    const description = isOilChange && (hasOil || hasFilter)
      ? "Troca de óleo e filtro em 28/11/2026. Valor deste lançamento referente apenas aos itens ainda não contabilizados."
      : expense.description;
    services.push({
      id: expense.id, date: expense.date, mileage: isOilChange ? 539000 : 0,
      type: expense.type, provider: isOilChange ? "Não informado (produtos ACDelco)" : "Não informado",
      description, partsCost: total, laborCost: 0, otherCost: 0, total, issueId: "",
    });
  }

  const issues = state.issues.map((issue) => {
    const detail = marco2IssueDetails[issue.id];
    if (!detail || issue.description.includes(detail)) return issue;
    const original = marco1State.issues.find(({ id }) => id === issue.id);
    const status = issue.id === "diag-marcador-temperatura" && issue.status === original?.status
      ? "Resolvida" : issue.status;
    return { ...issue, status, description: `${issue.description} ${detail}` };
  });

  const updatedMileage = (state.vehicle.currentMileage ?? 0) < 539000
    && (!state.vehicle.mileageUpdatedAt || state.vehicle.mileageUpdatedAt.slice(0, 10) < oilDate);

  const oilComponent = {
    id: "part-marco2-oleo-motor", name: "Óleo e filtro do motor", subsystem: "Motor",
    manufacturer: "ACDelco", partNumber: "20W-50 (4 litros) e filtro ACDelco",
    installedAt: oilDate, installedAtMileage: 539000, expectedLifeKm: 7000, expectedLifeMonths: 6,
    intervalSource: "Plano do proprietário: 546.000 km ou 28/05/2027, o que ocorrer primeiro.", condition: "Instalada",
  };
  const hasOilComponent = state.components.some((item) => item.id === oilComponent.id
    || (/oleo/.test(normalizeText(item.name)) && item.installedAt >= oilDate));

  return {
    ...state,
    vehicle: updatedMileage ? { ...state.vehicle, currentMileage: 539000, mileageUpdatedAt: oilDate } : state.vehicle,
    issues: [...issues, ...marco2Issues.filter((item) => !issues.some(
      (existing) => existing.id === item.id || normalizeText(existing.title) === normalizeText(item.title),
    ))],
    services: [...services, ...state.services],
    components: hasOilComponent ? state.components : [oilComponent, ...state.components],
    library: [
      { id: "lib-marco-2", category: "Marco", title: "Marco 2 — revisão de 30/11/2026", content: "Investimento da base consolidada: R$ 1.663,05. Marco 2: R$ 597,68, incluindo R$ 274,44 já lançados após o Marco 1 e R$ 323,24 em novas despesas. As datas individuais das quatro compras avulsas não foram informadas; foi usada a data da consolidação. Para a biblioteca técnica: manutenção preventiva, sensores, problemas recorrentes relatados em fóruns, limpeza do cofre, recuperação dos plásticos internos e planos estéticos." },
      ...(state.library ?? []).filter(({ id }) => id !== "lib-marco-2"),
    ],
    timeline: [...(state.timeline ?? []),
      { id: "hist-marco-2", date: marco2Date, title: "Marco 2 — manutenção e diagnóstico", description: "539.000 km. Óleo e filtro substituídos em 28/11/2026; próxima troca aos 546.000 km ou 28/05/2027. Ventoinha e marcador de temperatura recuperados; mangueira do respiro substituída. Fumaça melhorou e marcha lenta voltou a falhar. Veja as pendências para os diagnósticos em aberto." },
    ],
  };
}

const revisionId = "hist-marco-2-revisao";

export function applyMarco2(previous: AppState): AppState {
  const state = applyInitialMarco2(previous);
  if (state.timeline.some(({ id }) => id === revisionId)) return state;

  const issueUpdates = [
    { id: "diag-marcha-lenta", title: /marcha lenta com falha/, status: "Resolvida", note: "Marcha lenta voltou a ficar estável, sem falhas percebidas. A falha de injeção sob carga elétrica segue em investigação separada." },
    { id: "diag-marcador-combustivel", title: /marcador de combustivel/, status: "Resolvida", note: "O marcador aparentemente voltou a indicar corretamente. Acompanhar." },
    { id: "diag-ruido-metalico", title: /ruido metalico|estalo.*aceleracao/, status: "Resolvida", note: "Ruído deixou de ser ouvido recentemente. Acompanhar se o sintoma voltar." },
    { id: "diag-bujao-carter", title: /bujao do carter/, status: "Resolvida", note: "O posto avaliou o bujão como adequado e substituiu o anel de vedação na troca de óleo. Comprar peça de reserva é opcional." },
    { id: "diag-acabamento-interno", title: /acabamento interno e painel/, status: undefined, note: "Interior higienizado e capa de volante instalada. Frisos laterais completos, presilhas instaladas, tapetes e borrachas dos pedais substituídos. Ainda faltam remover a crosta dos plásticos e avaliar os forros das portas." },
  ];
  const issues = state.issues.map((issue) => {
    const correction = issueUpdates.find((item) => item.id === issue.id || item.title.test(normalizeText(issue.title)));
    if (!correction) return issue;
    return { ...issue, status: correction.status ?? issue.status, description: `${issue.description} Marco 2 (revisão): ${correction.note}` };
  });
  const pending = [
    ["diag-marco2-vedacoes", "Revisar vedações e fixações dos vidros", "Carroceria", "Média", "Vedações das janelas deterioradas e parafusos dos vidros traseiros corroídos."],
    ["diag-marco2-pintura", "Recuperar a pintura da carroceria", "Carroceria", "Baixa", "Pintura geral em mau estado. Aerofólio original já pintado; piscas receberam tinta vitral e ficam para substituição futura."],
    ["diag-marco2-cofre", "Limpar o cofre do motor", "Motor", "Baixa", "Cofre precisa de limpeza; avaliar limpeza cuidadosa dos conectores e componentes elétricos."],
    ["diag-marco2-luz-teto", "Substituir a luz de teto do motorista", "Elétrica", "Média", "A peça atual está danificada e falta comprar a substituta."],
    ["diag-marco2-luz-placa", "Diagnosticar a iluminação da placa", "Elétrica", "Média", "A luz de placa foi trocada e continua apagada. Investigar a alimentação e as conexões."],
    ["diag-marco2-injecao-carga", "Diagnosticar a injeção sob carga elétrica", "Motor", "Alta", "Falha da injeção observada ao acionar o ventilador interno. Acompanhar separadamente da marcha lenta, que está estável."],
  ] as const;
  for (const [id, title, subsystem, priority, description] of pending) {
    const duplicate = issues.some((item) => item.id === id
      || normalizeText(item.title) === normalizeText(title)
      || (id === "diag-marco2-injecao-carga" && /injecao.*(ventilador|carga)|(ventilador|carga).*injecao/.test(normalizeText(item.title))));
    if (!duplicate) issues.push({ id, title, subsystem, priority, description, status: "Aberta", detectedAt: marco2Date });
  }

  const componentUpdates: Record<string, { condition: string; note: string; manufacturer?: string }> = {
    "part-velas": { condition: "Instalada", manufacturer: "Bosch", note: "Velas novas instaladas." },
    "part-cabos": { condition: "Instalada", manufacturer: "Bosch", note: "Cabos novos instalados." },
    "part-tampa-distribuidor": { condition: "Instalada", note: "Tampa já substituída." },
    "part-rotor": { condition: "Instalada", note: "Rotor já substituído." },
    "part-filtro-ar": { condition: "Instalada", note: "Filtro de ar já substituído." },
    "part-tinta-vitral": { condition: "Utilizada", note: "Aplicada nos piscas. Substituição dos piscas é uma melhoria futura." },
    "part-placa-iluminacao": { condition: "Instalada com falha", note: "Luz trocada, ainda apagada." },
    "part-tapetes": { condition: "Instalada", note: "Tapetes substituídos." },
    "part-grampos-frisos": { condition: "Instalada", note: "Presilhas e grampos instalados." },
    "part-friso-lateral": { condition: "Instalada", note: "Frisos laterais completos." },
    "part-borrachas-pedais": { condition: "Instalada", note: "Borrachas dos pedais substituídas." },
  };
  const components = state.components.map((component) => {
    const update = componentUpdates[component.id];
    return update ? {
      ...component, condition: update.condition,
      manufacturer: update.manufacturer ?? component.manufacturer,
      intervalSource: `${component.intervalSource} Marco 2 (revisão): ${update.note}`,
    } : component;
  });

  return {
    ...state,
    issues,
    components,
    library: [...state.library,
      { id: "lib-marco-2-revisao", category: "Marco", title: "Marco 2 — revisão do prontuário", content: "Marcha lenta estável. Marcador de combustível aparentemente regularizado e ruído sob aceleração não observado recentemente. Bujão avaliado no posto e anel trocado. Falha de injeção ao acionar o ventilador interno segue aberta. Interior higienizado, capa de volante instalada e aerofólio original pintado. Pendências de conservação: plásticos internos, forros das portas, vedações, fixações dos vidros, pintura, limpeza do cofre, luz de teto e iluminação da placa. As peças já contabilizadas permanecem nos lançamentos originais." },
    ],
    timeline: [...state.timeline,
      { id: revisionId, date: marco2Date, title: "Marco 2 — correções e conservação", description: "Marcha lenta estabilizada; velas e cabos Bosch, tampa, rotor e filtro de ar instalados. Interior higienizado, capa no volante, aerofólio pintado, piscas retocados e anel do bujão substituído. Permanecem abertas a falha de injeção sob carga elétrica, a iluminação da placa e as pendências de conservação." },
    ],
  };
}

export const emptyState: AppState = applyMarco2(marco1State);

const DB_NAME = "central-kadett-94";
const STORE = "state";
function openDB(): Promise<IDBDatabase> { return new Promise((resolve, reject) => { const request = indexedDB.open(DB_NAME, 1); request.onupgradeneeded = () => request.result.createObjectStore(STORE); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); }
export async function loadState(): Promise<AppState> { try { const db = await openDB(); return await new Promise((resolve) => { const request = db.transaction(STORE).objectStore(STORE).get("main"); request.onsuccess = () => resolve(request.result ? applyMarco2(request.result) : emptyState); request.onerror = () => resolve(emptyState); }); } catch { return emptyState; } }
export async function saveState(state: AppState) { try { const db = await openDB(); const tx = db.transaction(STORE, "readwrite"); tx.objectStore(STORE).put(state, "main"); } catch { /* Interface remains usable if browser storage is unavailable. */ } }

export async function loadUserState(userId: string): Promise<AppState | null> {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const request = db.transaction(STORE).objectStore(STORE).get(`user:${userId}`);
      request.onsuccess = () => resolve(request.result ?? null);
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveUserState(userId: string, state: AppState) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(state, `user:${userId}`);
  } catch {
    /* The cloud copy remains authoritative if browser storage is unavailable. */
  }
}
