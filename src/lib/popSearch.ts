import { POPS } from "@/data/pops";
import { THEMES } from "@/data/themes";
import type { PopItem, ThemeId } from "@/types/pop";

export interface QuickSearchPreset {
  label: string;
  query: string;
}

export const QUICK_SEARCH_PRESETS: QuickSearchPreset[] = [
  { label: "🐢 Windows / Sistema lento", query: "windows lento" },
  { label: "❄️ Travou / Não responde", query: "programa travou" },
  { label: "🌐 Sem Internet / Wi-Fi", query: "sem internet" },
  { label: "☁️ OneDrive / Nuvem", query: "onedrive" },
  { label: "🖥️ Monitor / Escala 59Hz", query: "monitor externo" },
  { label: "💾 Disco cheio / Temporários", query: "disco espaco" },
  { label: "🎧 Áudio e Microfone", query: "audio microfone" },
  { label: "🔋 Bateria e Energia", query: "bateria carregador" },
  { label: "🛡️ Golpes e Vírus", query: "golpe phishing" },
  { label: "🔑 Senhas e Bloqueio", query: "senha privacidade" },
];

interface PopSemanticProfile {
  primary: string;
  related?: string;
}

// Mapeamento semântico completo dos 38 POPs (linguagem leiga, sintomas reais, sinônimos e termos técnicos)
const POP_SEARCH_PROFILES: Record<string, PopSemanticProfile> = {
  "POP-001": {
    primary:
      "limpar arquivos temporarios limpeza de disco temp %temp% cache lixeira apagar arquivos inuteis liberar espaco armazenamento cheio memoria cheia",
    related: "windows lento sistema lento sistemas lentos melhorar desempenho",
  },
  "POP-002": {
    primary:
      "windows lento sistema lento sistemas lentos notebook lento computador lento pc lento maquina lenta muito lento devagar pesado engasgando programas pesados processos alto consumo memoria cpu",
    related: "travando gerenciador de tarefas acelerar otimizar desempenho",
  },
  "POP-003": {
    primary:
      "demora para ligar lento ao ligar inicializacao lenta boot lento arranque aplicativos de inicializacao programas iniciando junto com windows demora iniciar",
    related: "windows lento sistema lento sistemas lentos desempenho",
  },
  "POP-004": {
    primary:
      "consumo cpu ram memoria disco 100% uso elevado gargalo sobrecarga aba desempenho verificar recursos",
    related:
      "windows lento sistema lento sistemas lentos computador lento travando pesado",
  },
  "POP-005": {
    primary:
      "reiniciar windows reiniciar notebook reiniciar computador desligar ou reiniciar inicializacao rapida limpar memoria ram bug falha temporaria",
    related: "windows lento sistema lento sistemas lentos destravar",
  },
  "POP-006": {
    primary:
      "espaco disponivel ssd hd disco local c cheio barra vermelha pouco espaco sem espaco falta de armazenamento gb livres",
    related: "windows lento sistema lento liberar espaco",
  },
  "POP-007": {
    primary:
      "gerenciador de tarefas ctrl shift esc ctrl alt del finalizar tarefa fechar programa travado aplicativo nao respondendo congelou encerrar processo",
    related: "sistema travado travando destravar",
  },
  "POP-008": {
    primary:
      "windows update atualizar windows atualizacao do sistema pendente reinicializacao necessaria seguranca versao",
    related: "sistema lento disco 100 atualizando",
  },
  "POP-009": {
    primary:
      "limpar tela limpar monitor display sujo mancha na tela marcas de dedo pano microfibra higienizar visor",
  },
  "POP-010": {
    primary:
      "limpar teclado higienizar touchpad mousepad teclas sujas poeira migalhas alcool isopropilico limpeza fisica perifericos",
  },
  "POP-011": {
    primary:
      "preservar bateria cuidar da bateria viciada descarregando rapido acabando rapido duracao autonomia ciclos tomada calor",
    related: "energia carregador carga",
  },
  "POP-012": {
    primary:
      "transportar notebook levar na mochila bolsa pasta viagem fechar tampa trincar quebrar tela transporte cuidado fisico",
  },
  "POP-013": {
    primary:
      "carregador fonte de energia cabo fio desencapado mau contato tomada curto eletrico cheiro de queimado nao carrega plugue",
    related: "bateria energia",
  },
  "POP-014": {
    primary:
      "superaquecimento esquentando muito notebook quente aquecendo calor excessivo cooler ventoinha barulho alto ventilacao abafado cama sofa",
    related: "desempenho lento por calor desligando sozinho",
  },
  "POP-015": {
    primary:
      "bloquear tela win l trancar computador sair da mesa ausentar privacidade seguranca fisica bloqueio automatico",
    related: "proteger dados senha",
  },
  "POP-016": {
    primary:
      "email suspeito phishing golpe fraude boleto falso link malicioso link estranho spam remetente falso anexo perigoso outlook seguranca",
    related: "virus invasao seguranca digital",
  },
  "POP-017": {
    primary:
      "criar senha trocar senha forte segura mfa autenticacao multifator dois fatores 2fa proteger acesso credenciais post-it",
    related: "seguranca digital conta bloqueada privacidade bloqueio",
  },
  "POP-018": {
    primary:
      "pendrive pen drive dispositivo usb hd externo verificar antivirus ejetar com seguranca porta usb midia removivel",
    related: "malware virus seguranca",
  },
  "POP-019": {
    primary:
      "armazenar arquivos corporativos onde salvar documentos backup nuvem onedrive sharepoint pasta de rede evitar perda de dados",
    related: "seguranca sincronizacao",
  },
  "POP-020": {
    primary:
      "suspeita de virus malware ransomware computador invadido hackeado infectado cliquei em link falso abri anexo estranho incidente seguranca",
    related: "antivirus golpe phishing emergencia",
  },
  "POP-021": {
    primary:
      "wifi externo rede publica hotel aeroporto cafe shopping restaurante 4g 5g rotear celular vpn corporativa home office viagem",
    related: "internet seguranca conexao",
  },
  "POP-022": {
    primary:
      "atalhos essenciais do windows teclas de atalho teclado produtividade comandos rapidos copiar colar alt tab win d win e",
  },
  "POP-023": {
    primary:
      "organizar arquivos organizar pastas padronizar nomes documentos area de trabalho baguncada caracteres especiais boas praticas",
  },
  "POP-024": {
    primary:
      "multiplas janelas dividir tela duas janelas lado a lado meia tela multitarefa area de trabalho virtual win seta win tab",
  },
  "POP-025": {
    primary:
      "configurar monitor externo segundo monitor segunda tela duas telas cabo hdmi displayport usb-c estender duplicar win p identificar telas ergonomia",
    related: "video imagem projetor",
  },
  "POP-026": {
    primary:
      "captura de tela tirar print printscreen recorte de tela ferramenta de captura win shift s foto da tela copiar imagem",
    related: "evidencia erro chamado",
  },
  "POP-027": {
    primary:
      "configurar audio microfone sem som sem audio mudo ninguem me ouve nao escuto fone de ouvido headset caixa de som reuniao teams zoom meet",
  },
  "POP-028": {
    primary:
      "utilizar onedrive sincronizar nuvem azul icone perto do relogio funcionamento basico status sincronizado",
    related: "arquivos nuvem backup",
  },
  "POP-029": {
    primary:
      "notebook nao conecta ao wifi sem internet internet caiu sem rede wifi desconectado modo aviao esquecer rede senha wifi globo sem sinal",
    related: "conexao falha de rede sistemas nao abrem",
  },
  "POP-030": {
    primary:
      "notebook esta lento o que fazer windows lento sistema lento sistemas lentos computador lento pc lento maquina lenta travando devagar checklist basico desempenho",
    related: "memoria cheia ssd cheio reiniciar lentidao geral",
  },
  "POP-031": {
    primary:
      "aplicativo parou de responder programa travou excel travou word travou outlook travou teams travou sistema congelou fechou sozinho recuperar documento",
    related: "nao responde finalizar tarefa travamento",
  },
  "POP-032": {
    primary:
      "notebook nao liga computador morto tela preta ao ligar botao power sem sinal de vida luz led carregador descarga residual",
    related: "energia tomada fonte bateria",
  },
  "POP-033": {
    primary:
      "abrir chamado de ti suporte tecnico pedir ajuda ticket central de atendimento portal de chamados falar com ti acionar suporte",
  },
  "POP-034": {
    primary:
      "coletar informacoes de um erro mensagem de erro codigo falha print completo horario evidencia agilizar suporte",
    related: "abrir chamado tirar print",
  },
  "POP-035": {
    primary:
      "notebook trava travou tudo tela congelada mouse nao mexe cursor congelou teclado travou win ctrl shift b reiniciar driver video desligamento forcado",
    related: "windows travou sistema travado congelamento total",
  },
  "POP-036": {
    primary:
      "erros de sincronizacao no onedrive x vermelho nuvem pausada nao sincroniza arquivo preso nome invalido reiniciar onedrive desvincular conta",
    related: "erro nuvem sharepoint",
  },
  "POP-037": {
    primary:
      "lentidao no onedrive onedrive lento deixando pc lento arquivos sob demanda liberar espaco limitar banda internet lenta webview2",
    related: "windows lento sistema lento sistemas lentos nuvem pesada",
  },
  "POP-038": {
    primary:
      "erro de escala monitor externo imagem distorcida tela cortada monitor piscando tremendo resolucao taxa de atualizacao abaixo de 59hz 50hz exibicao avancada",
    related: "segunda tela segundo monitor hdmi ajuste de video",
  },
};

// Grupos estritos de equivalência de sinônimos (evita falsos positivos mantendo alta cobertura)
const SYNONYM_GROUPS: string[][] = [
  [
    "lento",
    "lenta",
    "lentidao",
    "devagar",
    "lerdo",
    "pesado",
    "pesada",
    "engasgando",
    "desempenho",
    "performance",
  ],
  [
    "travou",
    "travado",
    "travada",
    "travando",
    "trava",
    "travamento",
    "congelou",
    "congelado",
    "congelada",
    "congelando",
    "destravar",
  ],
  [
    "internet",
    "wifi",
    "wireless",
    "rede",
    "conexao",
    "conecta",
    "conectar",
    "desconectado",
    "offline",
  ],
  [
    "disco",
    "ssd",
    "hd",
    "armazenamento",
    "espaco",
  ],
  [
    "temporario",
    "temporarios",
    "temp",
    "cache",
    "lixeira",
  ],
  [
    "limpar",
    "limpeza",
    "higienizar",
    "higienizacao",
  ],
  [
    "sujo",
    "suja",
    "sujeira",
    "mancha",
    "poeira",
  ],
  [
    "monitor",
    "tela",
    "display",
    "visor",
  ],
  [
    "escala",
    "resolucao",
    "distorcida",
    "cortada",
    "59hz",
    "50hz",
    "hz",
  ],
  [
    "audio",
    "som",
    "microfone",
    "fone",
    "headset",
    "mudo",
    "ouvir",
    "escutar",
  ],
  [
    "onedrive",
    "nuvem",
    "sincronizar",
    "sincronizacao",
    "sincroniza",
  ],
  [
    "bateria",
    "autonomia",
    "descarregando",
    "viciada",
  ],
  [
    "carregador",
    "fonte",
    "tomada",
  ],
  [
    "quente",
    "esquentando",
    "aquecendo",
    "superaquecimento",
    "calor",
    "cooler",
    "ventoinha",
    "ventilacao",
  ],
  [
    "phishing",
    "golpe",
    "fraude",
    "spam",
    "falso",
    "suspeito",
  ],
  [
    "virus",
    "malware",
    "ransomware",
    "infectado",
    "invadido",
    "hackeado",
  ],
  [
    "senha",
    "pin",
    "mfa",
    "2fa",
    "autenticacao",
  ],
  [
    "usb",
    "pendrive",
  ],
  [
    "print",
    "printscreen",
    "captura",
    "capturar",
    "recorte",
  ],
  [
    "chamado",
    "ticket",
    "suporte",
    "helpdesk",
  ],
];

const PURE_STOPWORDS = new Set([
  "o",
  "a",
  "os",
  "as",
  "um",
  "uma",
  "uns",
  "umas",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "em",
  "na",
  "no",
  "nas",
  "nos",
  "por",
  "para",
  "pra",
  "pelo",
  "pela",
  "ao",
  "aos",
  "e",
  "ou",
  "que",
  "qual",
  "quais",
  "isso",
  "esse",
  "essa",
  "este",
  "esta",
  "estou",
  "estao",
  "meu",
  "minha",
  "meus",
  "minhas",
  "seu",
  "sua",
  "muito",
  "mais",
  "menos",
  "ja",
  "so",
  "la",
  "ali",
  "aqui",
  "quando",
  "onde",
  "porque",
  "pq",
]);

// Palavras de contexto geral / plataforma: somam pontos de relevância, mas não bloqueiam POPs caso já exista um termo específico (ex.: em "windows lento", "lento" é obrigatório e "windows" dá bônus!)
const CONTEXT_MODIFIER_WORDS = new Set([
  "windows",
  "sistema",
  "computador",
  "notebook",
  "pc",
  "maquina",
  "equipamento",
  "aparelho",
  "programa",
  "aplicativo",
  "app",
  "corporativo",
  "empresa",
  "ecovis",
  "como",
  "fazer",
  "resolver",
  "corrigir",
  "arrumar",
  "solucionar",
  "evitar",
  "melhorar",
  "usar",
  "utilizar",
  "configurar",
  "identificar",
  "verificar",
  "abrir",
  "problema",
  "erro",
  "falha",
  "defeito",
  "bug",
  "duvida",
  "sem",
  "com",
  "nao",
  "tudo",
  "geral",
  "afins",
]);

export function normalizeSearchText(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bwi[\s-]*fi\b/g, "wifi")
    .replace(/\be[\s-]*mails?\b/g, "email")
    .replace(/\bpen[\s-]*drives?\b/g, "pendrive")
    .replace(/\btouch[\s-]*pad\b/g, "touchpad")
    .replace(/\bhome[\s-]*office\b/g, "home office")
    .replace(/\b(\d{2,3})\s*hz\b/g, "$1hz")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^a-z0-9%\s-]/g, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stemPtToken(token: string): string {
  let w = token.trim();
  if (w.length <= 3) return w;

  if (w.endsWith("oes") && w.length >= 5) {
    w = `${w.slice(0, -3)}ao`;
  } else if (w.endsWith("aes") && w.length >= 5) {
    w = `${w.slice(0, -3)}ao`;
  } else if (w.endsWith("ais") && w.length >= 5) {
    w = `${w.slice(0, -3)}al`;
  } else if (w.endsWith("eis") && w.length >= 5) {
    w = `${w.slice(0, -3)}el`;
  } else if (w.endsWith("ns") && w.length >= 5) {
    w = `${w.slice(0, -2)}m`;
  } else if (w.endsWith("res") && w.length >= 6) {
    w = w.slice(0, -2);
  } else if (
    w.endsWith("s") &&
    !w.endsWith("ss") &&
    w !== "virus" &&
    w !== "antivirus" &&
    w !== "windows" &&
    w !== "teams"
  ) {
    w = w.slice(0, -1);
  }

  return w;
}

function genderNeutralRoot(stemmed: string): string {
  if (stemmed.length >= 5 && (stemmed.endsWith("o") || stemmed.endsWith("a"))) {
    return stemmed.slice(0, -1);
  }
  return stemmed;
}

const TOKEN_TO_SYNONYMS = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
  const expanded = new Set<string>();
  for (const item of group) {
    const norm = normalizeSearchText(item);
    const stem = stemPtToken(norm);
    expanded.add(norm);
    expanded.add(stem);
  }
  for (const key of expanded) {
    const existing = TOKEN_TO_SYNONYMS.get(key) ?? new Set<string>();
    expanded.forEach((v) => existing.add(v));
    TOKEN_TO_SYNONYMS.set(key, existing);
  }
}

function getEquivalentTerms(rawToken: string): Set<string> {
  const stem = stemPtToken(rawToken);
  const equivalents = new Set<string>([rawToken, stem]);
  const fromRaw = TOKEN_TO_SYNONYMS.get(rawToken);
  const fromStem = TOKEN_TO_SYNONYMS.get(stem);
  fromRaw?.forEach((v) => equivalents.add(v));
  fromStem?.forEach((v) => equivalents.add(v));
  return equivalents;
}

interface IndexedPopEntry {
  pop: PopItem;
  codeNorm: string;
  popNumber: number;
  titleNorm: string;
  goalNorm: string;
  keywordsNorm: string;
  primaryNorm: string;
  relatedNorm: string;
  themeNorm: string;
  stepsNorm: string;
  coreWords: string[];
  coreStems: Set<string>;
  coreGenderRoots: Set<string>;
  relatedWords: string[];
  relatedStems: Set<string>;
  stepWords: string[];
}

const INDEXED_POPS: IndexedPopEntry[] = POPS.map((pop) => {
  const profile = POP_SEARCH_PROFILES[pop.code];
  const theme = THEMES.find((t) => t.id === pop.themeId);

  const codeNorm = normalizeSearchText(pop.code);
  const numMatch = pop.code.match(/(\d+)/);
  const popNumber = numMatch ? Number(numMatch[1]) : 0;

  const titleNorm = normalizeSearchText(pop.title);
  const goalNorm = normalizeSearchText(pop.goal);
  const keywordsNorm = normalizeSearchText(pop.keywords);
  const primaryNorm = normalizeSearchText(profile?.primary ?? "");
  const relatedNorm = normalizeSearchText(profile?.related ?? "");
  const themeNorm = normalizeSearchText(theme ? `${theme.name} ${theme.desc}` : "");
  const stepsNorm = normalizeSearchText(
    pop.steps.map((s) => `${s.lead} ${s.text}`).join(" ")
  );

  const coreText = `${codeNorm} ${titleNorm} ${goalNorm} ${keywordsNorm} ${primaryNorm}`;
  const coreWords = Array.from(new Set(coreText.split(" ").filter(Boolean)));
  const coreStems = new Set(coreWords.map(stemPtToken));
  const coreGenderRoots = new Set(
    Array.from(coreStems).map(genderNeutralRoot)
  );

  const relatedWords = Array.from(
    new Set(`${relatedNorm} ${themeNorm}`.split(" ").filter(Boolean))
  );
  const relatedStems = new Set(relatedWords.map(stemPtToken));

  const stepWords = Array.from(new Set(stepsNorm.split(" ").filter(Boolean)));

  return {
    pop,
    codeNorm,
    popNumber,
    titleNorm,
    goalNorm,
    keywordsNorm,
    primaryNorm,
    relatedNorm,
    themeNorm,
    stepsNorm,
    coreWords,
    coreStems,
    coreGenderRoots,
    relatedWords,
    relatedStems,
    stepWords,
  };
});

function scoreTokenAgainstEntry(
  rawToken: string,
  entry: IndexedPopEntry,
  allowStepFallback = false
): number {
  const stem = stemPtToken(rawToken);
  const root = genderNeutralRoot(stem);
  const equivalents = getEquivalentTerms(rawToken);

  let best = 0;

  // 1. Título e Objetivo (peso máximo)
  const titleAndGoalWords = `${entry.titleNorm} ${entry.goalNorm}`.split(" ");
  for (const w of titleAndGoalWords) {
    if (!w) continue;
    const wStem = stemPtToken(w);
    if (w === rawToken || wStem === stem) {
      best = Math.max(best, 55);
    } else if (equivalents.has(w) || equivalents.has(wStem)) {
      best = Math.max(best, 42);
    } else if (root.length >= 4 && genderNeutralRoot(wStem) === root) {
      best = Math.max(best, 40);
    } else if (rawToken.length >= 3 && w.startsWith(rawToken)) {
      best = Math.max(best, 32);
    }
  }

  // 2. Keywords + Termos Primários Curados do POP
  if (best < 45) {
    for (const eq of equivalents) {
      if (entry.coreStems.has(eq)) {
        const isDirect = eq === rawToken || eq === stem;
        best = Math.max(best, isDirect ? 44 : 34);
      }
    }
    if (best === 0 && root.length >= 4 && entry.coreGenderRoots.has(root)) {
      best = Math.max(best, 32);
    }
    if (best === 0 && rawToken.length >= 3) {
      if (entry.coreWords.some((cw) => cw.startsWith(rawToken))) {
        best = Math.max(best, 26);
      }
    }
  }

  // 3. Termos Relacionados / Tema
  if (best < 25) {
    for (const eq of equivalents) {
      if (entry.relatedStems.has(eq)) {
        const isDirect = eq === rawToken || eq === stem;
        best = Math.max(best, isDirect ? 22 : 16);
      }
    }
    if (best === 0 && rawToken.length >= 4) {
      if (entry.relatedWords.some((rw) => rw.startsWith(rawToken))) {
        best = Math.max(best, 14);
      }
    }
  }

  // 4. Fallback em palavras internas dos passos apenas quando nenhum POP bateu pelos campos principais
  if (allowStepFallback && best === 0 && rawToken.length >= 4) {
    if (
      entry.stepWords.some(
        (sw) =>
          sw === rawToken || stemPtToken(sw) === stem || sw.startsWith(rawToken)
      )
    ) {
      best = 10;
    }
  }

  return best;
}

export function searchAndRankPops(
  rawQuery: string,
  selectedTheme: ThemeId = "all"
): PopItem[] {
  const themeFiltered = INDEXED_POPS.filter(
    (entry) => selectedTheme === "all" || entry.pop.themeId === selectedTheme
  );

  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return themeFiltered.map((e) => e.pop);
  }

  // Atalho direto para busca por número/código do POP (ex.: "pop 2", "pop-002", "029", "38")
  const explicitPopCodeMatch = trimmed
    .toLowerCase()
    .match(/^(?:pop[\s-]*)?0*(\d{1,2})$/);
  if (explicitPopCodeMatch) {
    const targetNum = Number(explicitPopCodeMatch[1]);
    const exactCodeHits = themeFiltered.filter((e) => e.popNumber === targetNum);
    if (exactCodeHits.length > 0) {
      return exactCodeHits.map((e) => e.pop);
    }
  }

  const normQuery = normalizeSearchText(trimmed);
  if (!normQuery) {
    return themeFiltered.map((e) => e.pop);
  }

  const rawTokens = normQuery
    .split(" ")
    .filter((t) => t.length > 0 && !PURE_STOPWORDS.has(t));

  if (rawTokens.length === 0) {
    return themeFiltered.map((e) => e.pop);
  }

  const specificTokens = rawTokens.filter((t) => {
    const st = stemPtToken(t);
    return !CONTEXT_MODIFIER_WORDS.has(t) && !CONTEXT_MODIFIER_WORDS.has(st);
  });

  const contextTokens = rawTokens.filter((t) => {
    const st = stemPtToken(t);
    return CONTEXT_MODIFIER_WORDS.has(t) || CONTEXT_MODIFIER_WORDS.has(st);
  });

  const requiredTokens =
    specificTokens.length > 0 ? specificTokens : contextTokens;
  const optionalBonusTokens =
    specificTokens.length > 0 ? contextTokens : [];

  const applyPhraseBonus = (entry: IndexedPopEntry, baseScore: number) => {
    let score = baseScore;
    if (normQuery.length >= 4) {
      if (entry.titleNorm.includes(normQuery)) {
        score += 95;
      } else if (entry.goalNorm.includes(normQuery)) {
        score += 80;
      } else if (entry.primaryNorm.includes(normQuery)) {
        score += 70;
      } else if (entry.keywordsNorm.includes(normQuery)) {
        score += 60;
      } else if (entry.relatedNorm.includes(normQuery)) {
        score += 25;
      }
    }
    return score;
  };

  // Passada 1: Precisão máxima — exige todos os tokens específicos nos campos semânticos curados
  const scoredResults: Array<{ pop: PopItem; score: number }> = [];

  for (const entry of themeFiltered) {
    let totalScore = 0;
    let allRequiredMatched = true;

    for (const reqTok of requiredTokens) {
      const tokScore = scoreTokenAgainstEntry(reqTok, entry, false);
      if (tokScore <= 0) {
        allRequiredMatched = false;
        break;
      }
      totalScore += tokScore;
    }

    if (!allRequiredMatched) {
      continue;
    }

    for (const optTok of optionalBonusTokens) {
      const optScore = scoreTokenAgainstEntry(optTok, entry, false);
      if (optScore > 0) {
        totalScore += Math.min(20, Math.round(optScore * 0.45));
      }
    }

    scoredResults.push({
      pop: entry.pop,
      score: applyPhraseBonus(entry, totalScore),
    });
  }

  // Passada 2 (Fallback para frases longas ou termos muito específicos nos passos): relaxa correspondência parcial quando a Passada 1 retorna vazio
  if (scoredResults.length === 0) {
    const minMatchedNeeded =
      requiredTokens.length <= 2
        ? requiredTokens.length
        : Math.max(1, Math.ceil(requiredTokens.length * 0.5));

    for (const entry of themeFiltered) {
      let matchedCount = 0;
      let totalScore = 0;

      for (const reqTok of requiredTokens) {
        const tokScore = scoreTokenAgainstEntry(reqTok, entry, true);
        if (tokScore > 0) {
          matchedCount += 1;
          totalScore += tokScore;
        }
      }

      if (matchedCount >= minMatchedNeeded && totalScore > 0) {
        scoredResults.push({
          pop: entry.pop,
          score: applyPhraseBonus(entry, totalScore + matchedCount * 25),
        });
      }
    }
  }

  scoredResults.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.pop.code.localeCompare(b.pop.code);
  });

  return scoredResults.map((item) => item.pop);
}
