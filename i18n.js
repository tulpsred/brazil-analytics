const translations = {
  en: {
    "logo": "BRAZIL IN NUMBERS",
    "nav-v": "Violence",
    "nav-e": "Economy & Inequality",
    "nav-p": "Property & Drug Trafficking",
    "kicker": "DATA RESEARCH • 2026",
    "hero-t": "Geography of Inequality and Crime in Brazil",
    "hero-p": "Interactive atlas based on official Ministry of Justice (SINESP VDE) and IBGE census data: how class stratification, capital, and peripheral development shape the crime map.",
    "f1": "municipalities analyzed in the violent crime section",
    "f2": "federative units (states) in the economic and property sections",
    "f3": "interactive maps normalized per 100,000 inhabitants",
    "sec-t": "Research Sections",
    "tag-v": "MUNICIPAL LEVEL • 6 MAPS",
    "c1-t": "Violent Crime",
    "c1-p": "Intentional homicides, attempted murders, femicide, robbery-murders, and fatal assaults across all 5,570 cities.",
    "c1-cta": "Open violence atlas →",
    "tag-e": "STATE LEVEL • 6 MAPS",
    "c2-t": "Economy, Inequality & Social Cost",
    "c2-p": "Per capita income, GDP per capita, and Gini index compared with deaths by state intervention and suicides.",
    "c2-cta": "Open economic slice →",
    "tag-p": "STATE LEVEL • 5 MAPS",
    "c3-t": "Property Crime & Drug Trafficking",
    "c3-p": "Vehicle thefts and armed carjackings, bank and cargo robberies, and drug trafficking detection rates.",
    "c3-cta": "Open property section →",
    "meth-t": "Methodology & Data Sources",
    "meth-p": "All absolute crime and mortality figures are normalized per 100,000 inhabitants using IBGE census data to accurately compare Southeast metropolises with sparsely populated Amazon municipalities. Economic metrics are sourced from PNAD Contínua and Contas Regionais (IBGE).",
    "footer": "Research and visualization by channel author",
    "back": "← BACK TO HOME",
    "v-h1": "Violent Crime in Brazilian Municipalities",
    "v-p": "Select a crime category to switch the interactive map (SINESP VDE / IBGE data per 100,000 inhabitants across 5,570 cities)",
    "vt-0": "Intentional Homicides",
    "vt-1": "Attempted Murders",
    "vt-2": "Femicide",
    "vt-3": "Attempted Femicide",
    "vt-4": "Robbery-Murder",
    "vt-5": "Fatal Assault",
    "e-h1": "Economy, Inequality & Social Cost by Brazilian States",
    "e-p": "Comparing household income, GDP, and class stratification (IBGE) with police intervention deaths and suicides (SINESP VDE)",
    "et-0": "Per Capita Income",
    "et-1": "GDP Per Capita",
    "et-2": "Gini Index",
    "et-3": "Deaths by State Agents",
    "et-4": "State Agents Killed",
    "et-5": "Suicides",
    "p-h1": "Property Crime & Drug Trafficking by Brazilian States",
    "p-p": "Statistics on vehicle theft, attacks on financial and logistics infrastructure, and drug trafficking (SINESP VDE / IBGE per 100k)",
    "pt-0": "Vehicle Theft",
    "pt-1": "Armed Carjacking",
    "pt-2": "Bank Robbery",
    "pt-3": "Cargo Robbery",
    "pt-4": "Drug Trafficking"
  },
  pt: {
    "logo": "BRASIL EM NÚMEROS",
    "nav-v": "Violência",
    "nav-e": "Economia e Desigualdade",
    "nav-p": "Patrimônio e Tráfico",
    "kicker": "PESQUISA DE DADOS • 2026",
    "hero-t": "Geografia da Desigualdade e do Crime no Brasil",
    "hero-p": "Atlas interativo baseado em dados oficiais do Ministério da Justiça (SINESP VDE) e do Censo IBGE: como a estratificação de classes, o capital e o desenvolvimento periférico moldam o mapa da criminalidade.",
    "f1": "municípios analisados no bloco de crimes violentos",
    "f2": "unidades federativas (estados) nos recortes econômico e patrimonial",
    "f3": "mapas interativos normalizados por 100 mil habitantes",
    "sec-t": "Seções da Pesquisa",
    "tag-v": "NÍVEL MUNICIPAL • 6 MAPAS",
    "c1-t": "Criminalidade Violenta",
    "c1-p": "Homicídios dolosos, tentativas de homicídio, feminicídio, latrocínio e lesão corporal seguida de morte nos 5.570 municípios.",
    "c1-cta": "Abrir atlas da violência →",
    "tag-e": "NÍVEL ESTADUAL • 6 MAPAS",
    "c2-t": "Economia, Desigualdade e Custo Social",
    "c2-p": "Renda domiciliar per capita, PIB per capita e índice de Gini comparados com mortes por intervenção policial e suicídios.",
    "c2-cta": "Abrir recorte econômico →",
    "tag-p": "NÍVEL ESTADUAL • 5 MAPAS",
    "c3-t": "Crimes Patrimoniais e Tráfico de Drogas",
    "c3-p": "Furtos e roubos de veículos, roubos a instituições financeiras e de cargas, além dos registros de tráfico de drogas.",
    "c3-cta": "Abrir bloco patrimonial →",
    "meth-t": "Metodologia e Fontes de Dados",
    "meth-p": "Todos os números absolutos de criminalidade e mortalidade foram calculados por 100.000 habitantes segundo o Censo IBGE, permitindo comparar metrópoles do Sudeste com municípios pouco povoados da Amazônia. Os indicadores econômicos são da PNAD Contínua e Contas Regionais (IBGE).",
    "footer": "Pesquisa e visualização elaboradas pelo autor do canal",
    "back": "← VOLTAR AO INÍCIO",
    "v-h1": "Criminalidade Violenta nos Municípios Brasileiros",
    "v-p": "Selecione uma categoria de crime para alternar o mapa interativo (dados SINESP VDE / IBGE por 100 mil habitantes em 5.570 cidades)",
    "vt-0": "Homicídio Doloso",
    "vt-1": "Tentativa de Homicídio",
    "vt-2": "Feminicídio",
    "vt-3": "Tentativa de Feminicídio",
    "vt-4": "Latrocínio",
    "vt-5": "Lesão Corporal Seg. de Morte",
    "e-h1": "Economia, Desigualdade e Custo Social por Estados",
    "e-p": "Comparação entre renda, PIB e estratificação de classes (IBGE) com mortes por intervenção de agentes do Estado e suicídios (SINESP VDE)",
    "et-0": "Renda per Capita",
    "et-1": "PIB per Capita",
    "et-2": "Índice de Gini",
    "et-3": "Morte por Intervenção do Estado",
    "et-4": "Morte de Agente do Estado",
    "et-5": "Suicídio",
    "p-h1": "Crimes Patrimoniais e Tráfico de Drogas por Estados",
    "p-p": "Estatísticas de furto e roubo de veículos, roubo a bancos e cargas e tráfico de drogas (SINESP VDE / IBGE por 100 mil hab.)",
    "pt-0": "Furto de Veículo",
    "pt-1": "Roubo de Veículo",
    "pt-2": "Roubo a Banco",
    "pt-3": "Roubo de Carga",
    "pt-4": "Tráfico de Drogas",
    "← Портфолио": { en: "← Portfolio", pt: "← Portfólio" },
  "Открытые данные и воспроизводимость (Open Data)": { en: "Open Data & Reproducibility", pt: "Dados Abertos e Reprodutibilidade" },
  "Для академической проверки и повторного анализа все очищенные и нормированные таблицы по 27 штатам и 5 570 муниципалитетам (SINESP VDE, IBGE, IPEA) доступны для прямого скачивания в открытом репозитории проекта:": { en: "For academic verification and replication, all cleaned and normalized datasets across 27 states and 5,570 municipalities (SINESP VDE, IBGE, IPEA) are available for direct download in the project's open repository:", pt: "Para verificação acadêmica e replicação, todas as bases limpas e padronizadas dos 27 estados e 5.570 municípios (SINESP VDE, IBGE, IPEA) estão disponíveis para download direto no repositório aberto do projeto:" },
  "↓ Скачать сводную базу по штатам и городам (XLSX)": { en: "↓ Download Master Dataset: States & Cities (XLSX)", pt: "↓ Baixar Base Consolidada: Estados e Municípios (XLSX)" },
  "Репозиторий на GitHub →": { en: "GitHub Repository →", pt: "Repositório no GitHub →" },
  "Матрица корреляций (27 штатов)": { en: "Correlation Matrix (27 States)", pt: "Matriz de Correlação (27 Estados)" },
  "Матрица корреляций (27 штатов)": { en: "Correlation Matrix (27 States)", pt: "Matriz de Correlação (27 Estados)" },
  "Корреляция социально-экономических факторов и преступности (N = 27 штатов)": { en: "Correlation Between Socioeconomic Factors and Crime (N = 27 States)", pt: "Correlação entre Fatores Socioeconômicos e Criminalidade (N = 27 Estados)" },
  "Линейный коэффициент Пирсона (r) и ранговый коэффициент Спирмена (ρ, устойчивый к выбросам). Жирным выделены статистически значимые связи (p < 0,05).": { en: "Pearson linear correlation (r) and Spearman rank correlation (ρ, robust to outliers). Statistically significant relationships (p < 0.05) are highlighted in bold.", pt: "Correlação linear de Pearson (r) e correlação de postos de Spearman (ρ, robusta a outliers). Relações estatisticamente significativas (p < 0,05) estão em negrito." },
  "Категория (на 100 тыс. жителей)": { en: "Category (per 100k inhabitants)", pt: "Categoria (por 100 mil habitantes)" },
  "Среднедушевой доход (BRL)": { en: "Per Capita Income (BRL)", pt: "Renda per Capita (BRL)" },
  "ВВП на душу населения": { en: "GDP Per Capita", pt: "PIB per Capita" },
  "Индекс Джини (неравенство)": { en: "Gini Index (Inequality)", pt: "Índice de Gini (Desigualdade)" },
  "Тайные кражи авто (Furto)": { en: "Vehicle Theft (Furto)", pt: "Furto de Veículo" },
  "Разбойные угоны авто (Roubo)": { en: "Armed Carjacking (Roubo)", pt: "Roubo de Veículo" },
  "Выявленная наркоторговля": { en: "Recorded Drug Trafficking", pt: "Tráfico de Drogas Registrado" },
  "Гибель от действий силовиков": { en: "Deaths by State Agents", pt: "Morte por Intervenção do Estado" },
  "Самоубийства": { en: "Suicides", pt: "Suicídios" },
  "Тайные кражи напрямую растут вместе с достатком региона, тогда как насильственный разбой определяется уровнем расслоения (индексом Джини). Гибель от рук полиции и самоубийства не сводятся к линейным экономическим показателям штатов.": { en: "Non-violent theft rises directly with regional wealth, whereas armed robbery is driven by inequality (Gini index). Police killings and suicides cannot be reduced to linear state-level economic indicators.", pt: "O furto cresce diretamente com a riqueza regional, enquanto o roubo armado é impulsionado pela desigualdade (índice de Gini). Mortes por intervenção policial e suicídios não se reduzem a indicadores econômicos lineares." }
}
};

const originalRu = {};

function setLang(lang) {
  localStorage.setItem('siteLang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!originalRu[key]) originalRu[key] = el.textContent;
    if (lang === 'ru') {
      el.textContent = originalRu[key];
    } else if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.style.fontWeight = (btn.dataset.lang === lang) ? '600' : '400';
    btn.style.color = (btn.dataset.lang === lang) ? '#1F2421' : '#646B66';
    btn.style.borderBottom = (btn.dataset.lang === lang) ? '2px solid #2E7D5B' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('siteLang') || 'ru';
  setLang(saved);
});
const dict = {
  "БРАЗИЛИЯ В ЦИФРАХ": { en: "BRAZIL IN NUMBERS", pt: "BRASIL EM NÚMEROS" },
  "Насилие": { en: "Violence", pt: "Violência" },
  "Экономика и неравенство": { en: "Economy & Inequality", pt: "Economia e Desigualdade" },
  "Имущество и наркотрафик": { en: "Property & Drugs", pt: "Patrimônio e Tráfico" },
  "← На главную страницу": { en: "← BACK TO HOME", pt: "← VOLTAR AO INÍCIO" },
    "Дата-исследование • 2026": { en: "Data Research • 2026", pt: "Pesquisa de Dados • 2026" },
  "География неравенства и преступности в Бразилии": { en: "Geography of Inequality and Crime in Brazil", pt: "Geografia da Desigualdade e do Crime no Brasil" },
  "Интерактивный атлас на основе официальной статистики Минюста (SINESP VDE) и переписи населения (IBGE): как классовое расслоение, капитал и периферийное развитие определяют карту преступлений.": { en: "Interactive atlas based on official Ministry of Justice (SINESP VDE) and IBGE census data: how class stratification, capital, and peripheral development shape the crime map.", pt: "Atlas interativo baseado em dados oficiais do Ministério da Justiça (SINESP VDE) e do Censo IBGE: como a estratificação de classes, o capital e o desenvolvimento periférico moldam o mapa da criminalidade." },
  "Разделы исследования": { en: "Research Sections", pt: "Seções da Pesquisa" },
    "муниципалитетов проанализировано в блоке насильственной преступности": { en: "municipalities analyzed in the violent crime section", pt: "municípios analisados no bloco de crimes violentos" },
  "федеративных единиц (штатов) в экономическом и имущественном срезах": { en: "federative units (states) in the economic and property sections", pt: "unidades federativas (estados) nos recortes econômico e patrimonial" },
  "интерактивных карт с нормировкой показателей на 100 000 жителей": { en: "interactive maps normalized per 100,000 inhabitants", pt: "mapas interativos normalizados por 100 mil habitantes" },
  "Муниципальный уровень • 6 карт": { en: "Municipal Level • 6 Maps", pt: "Nível Municipal • 6 Mapas" },
  "Насильственная преступность": { en: "Violent Crime", pt: "Criminalidade Violenta" },
  "Умышленные убийства, покушения, фемицид, разбой и побои со смертельным исходом по всем 5 570 городам страны.": { en: "Intentional homicides, attempted murders, femicide, robbery-murders, and fatal assaults across all 5,570 cities.", pt: "Homicídios dolosos, tentativas de homicídio, feminicídio, latrocínio e lesão corporal seguida de morte nos 5.570 municípios." },
  "Открыть атлас насилия →": { en: "Open violence atlas →", pt: "Abrir atlas da violência →" },
  "Уровень штатов • 6 карт": { en: "State Level • 6 Maps", pt: "Nível Estadual • 6 Mapas" },
  "Экономика, неравенство и социальная сцена": { en: "Economy, Inequality & Social Scene", pt: "Economia, Desigualdade e Cenário Social" },
  "Среднедушевой доход, ВВП на душу населения и индекс Джини в сопоставлении с гибелью от рук силовиков и самоубийствами.": { en: "Per capita income, GDP per capita, and Gini index compared with deaths by state intervention and suicides.", pt: "Renda domiciliar per capita, PIB per capita e índice de Gini comparados com mortes por intervenção policial e suicídios." },
  "Открыть экономический срез →": { en: "Open economic slice →", pt: "Abrir recorte econômico →" },
  "Уровень штатов • 5 карт": { en: "State Level • 5 Maps", pt: "Nível Estadual • 5 Mapas" },
  "Имущественные преступления и наркотрафик": { en: "Property Crime & Drug Trafficking", pt: "Crimes Patrimoniais e Tráfico de Drogas" },
  "Тайные кражи и разбойные угоны авто, налёты на банки и грузовые коридоры, а также статистика выявления наркоторговли.": { en: "Vehicle thefts and armed carjackings, bank and cargo robberies, and drug trafficking detection rates.", pt: "Furtos e roubos de veículos, roubos a instituições financeiras e de cargas, além dos registros de tráfico de drogas." },
  "Открыть имущественный блок →": { en: "Open property section →", pt: "Abrir bloco patrimonial →" },
  "О методологии и источниках": { en: "Methodology & Data Sources", pt: "Metodologia e Fontes de Dados" },
  "Все абсолютные показатели преступности и смертности пересчитаны на": { en: "All absolute crime and mortality figures are normalized per", pt: "Todos os números absolutos de criminalidade e mortalidade foram calculados por" },
  "100 000 жителей": { en: "100,000 inhabitants", pt: "100.000 habitantes" },
  "по данным переписи IBGE, чтобы корректно сопоставлять мегаполисы Юго-Востока с малонаселёнными муниципалитетами Амазонии. Экономические метрики приведены по данным PNAD Contínua и Contas Regionais (IBGE).": { en: "using IBGE census data to accurately compare Southeast metropolises with sparsely populated Amazon municipalities. Economic metrics are sourced from PNAD Contínua and Contas Regionais (IBGE).", pt: "segundo o Censo IBGE, permitindo comparar metrópoles do Sudeste com municípios pouco povoados da Amazônia. Os indicadores econômicos são da PNAD Contínua e Contas Regionais (IBGE)." },
  "Исследование и визуализация подготовлены автором канала": { en: "Research and visualization by channel author", pt: "Pesquisa e visualização elaboradas pelo autor do canal" },
  "Насильственная преступность в муниципалитетах Бразилии": { en: "Violent Crime in Brazilian Municipalities", pt: "Criminalidade Violenta nos Municípios Brasileiros" },
  "Выберите категорию преступления для переключения интерактивной карты (данные SINESP VDE / IBGE на 100 000 жителей по 5 570 городам)": { en: "Select a crime category to switch the interactive map (SINESP VDE / IBGE data per 100,000 inhabitants across 5,570 cities)", pt: "Selecione uma categoria de crime para alternar o mapa interativo (dados SINESP VDE / IBGE por 100 mil habitantes em 5.570 cidades)" },
  "Умышленные убийства": { en: "Intentional Homicides", pt: "Homicídio Doloso" },
  "Покушения на убийство": { en: "Attempted Murders", pt: "Tentativa de Homicídio" },
  "Фемицид": { en: "Femicide", pt: "Feminicídio" },
  "Покушения на фемицид": { en: "Attempted Femicide", pt: "Tentativa de Feminicídio" },
  "Разбой со смерт. исходом": { en: "Robbery-Murder", pt: "Latrocínio" },
  "Побои со смерт. исходом": { en: "Fatal Assault", pt: "Lesão Corporal Seg. de Morte" },
  "Экономика, неравенство и социальная сцена по штатам Бразилии": { en: "Economy, Inequality & Social Scene by Brazilian States", pt: "Economia, Desigualdade e Cenário Social por Estados" },
  "Сопоставление уровня доходов, ВРП и классового расслоения (IBGE) со смертностью в ходе силовых операций и самоубийствами (SINESP VDE)": { en: "Comparing household income, GDP, and class stratification (IBGE) with police intervention deaths and suicides (SINESP VDE)", pt: "Comparação entre renda, PIB e estratificação de classes (IBGE) com mortes por intervenção de agentes do Estado e suicídios (SINESP VDE)" },
  "Среднедушевой доход": { en: "Per Capita Income", pt: "Renda per Capita" },
  "ВВП на душу населения": { en: "GDP Per Capita", pt: "PIB per Capita" },
  "Индекс Джини": { en: "Gini Index", pt: "Índice de Gini" },
  "Гибель от действий силовиков": { en: "Deaths by State Agents", pt: "Morte por Intervenção do Estado" },
  "Гибель силовиков": { en: "State Agents Killed", pt: "Morte de Agente do Estado" },
  "Самоубийства": { en: "Suicides", pt: "Suicídio" },
  "Имущественные преступления и наркотрафик по штатам Бразилии": { en: "Property Crime & Drug Trafficking by Brazilian States", pt: "Crimes Patrimoniais e Tráfico de Drogas por Estados" },
  "Статистика хищений транспорта, нападений на финансовую и логистическую инфраструктуру и наркоторговли (SINESP VDE / IBGE на 100 000 жителей)": { en: "Statistics on vehicle theft, attacks on financial and logistics infrastructure, and drug trafficking (SINESP VDE / IBGE per 100k)", pt: "Estatísticas de furto e roubo de veículos, roubo a bancos e cargas e tráfico de drogas (SINESP VDE / IBGE por 100 mil hab.)" },
  "Кражи авто": { en: "Vehicle Theft", pt: "Furto de Veículo" },
  "Разбойные угоны авто": { en: "Armed Carjacking", pt: "Roubo de Veículo" },
  "Ограбления банков": { en: "Bank Robbery", pt: "Roubo a Banco" },
  "Ограбления грузов": { en: "Cargo Robbery", pt: "Roubo de Carga" },
  "Наркоторговля": { en: "Drug Trafficking", pt: "Tráfico de Drogas" },
    "Демография и корреляции": { en: "Demography & Correlations", pt: "Demografia e Correlações" },
  "Аналитика и графики • 5 визуализаций": { en: "Analytics & Charts • 5 Visuals", pt: "Análise e Gráficos • 5 Visuais" },
  "Демография жертв и корреляции": { en: "Victim Demography & Correlations", pt: "Demografia das Vítimas e Correlações" },
  "Расово-гендерный профиль убийств, «скрытые» смерти (IPEA) и диаграммы зависимости преступности от индекса Джини и доходов.": { en: "Race-gender homicide profile, 'hidden' deaths (IPEA), and scatter plots linking crime to Gini index and income.", pt: "Perfil racial e de gênero dos homicídios, mortes 'ocultas' (IPEA) e gráficos de correlação entre crime, índice de Gini e renda." },
  "Открыть аналитику →": { en: "Open analytics →", pt: "Abrir análise →" },
  "Демография жертв и статистические корреляции": { en: "Victim Demography & Statistical Correlations", pt: "Demografia das Vítimas e Correlações Estatísticas" },
  "Расово-гендерный профиль смертности, «скрытые убийства» (IPEA) и связь социально-экономического неравенства с преступностью": { en: "Race-gender mortality profile, 'hidden homicides' (IPEA), and the link between socioeconomic inequality and crime", pt: "Perfil racial e de gênero da mortalidade, 'homicídios ocultos' (IPEA) e a relação entre desigualdade e crime" },
  "Убийства по расе и полу": { en: "Homicides by Race & Sex", pt: "Homicídios por Raça e Sexo" },
  "Официальные и «скрытые» убийства": { en: "Official vs 'Hidden' Homicides", pt: "Homicídios Registrados vs 'Ocultos'" },
  "Расовый разрыв в 27 столицах": { en: "Racial Gap in 27 Capitals", pt: "Desigualdade Racial nas 27 Capitais" },
  "Индекс Джини и разбойные угоны": { en: "Gini Index vs Armed Carjackings", pt: "Índice de Gini vs Roubo de Veículos" },
  "Доходы и кражи авто": { en: "Income vs Vehicle Theft", pt: "Renda vs Furto de Veículos" }
};
function applyLang(lang) {
  localStorage.setItem('lang', lang);
  document.querySelectorAll('a, h1, h2, h3, p, span, button, div, footer, strong').forEach(el => {
    el.childNodes.forEach(node => {
      if (node.nodeType === 3 && node.textContent.trim()) {
        const t = node._ru || node.textContent.trim();
        if (!node._ru) node._ru = t;
        const translated = (lang === 'ru') ? t : (dict[t]?.[lang] || t);
        node.textContent = node.textContent.replace(node.textContent.trim(), translated);
      }
    });
  });
}
const fav = document.createElement('link');
fav.rel = 'icon';
const ns = ['http:/', 'www.w3.org', '2000', 'svg'].join('/');
fav.href = `data:image/svg+xml,<svg xmlns='${ns}' viewBox='0 0 64 44'><rect width='64' height='44' rx='6' fill='%232E7D5B'/><polygon points='32,6 58,22 32,38 6,22' fill='%23EAB308'/><circle cx='32' cy='22' r='10' fill='%231E40AF'/></svg>`;
document.head.appendChild(fav);
