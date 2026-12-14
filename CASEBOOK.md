# Evidências do portfólio

Este registro distingue experiência informada pelo autor, artefatos públicos e demonstrações criadas para apresentar o método. Serve de base editorial para atualizar os cases sem criar números, clientes ou resultados não fornecidos.

## Origem e alcance

| Frente | Base disponível | Como aparece |
| --- | --- | --- |
| Prompts | Exemplo estruturado criado para o portfólio, com entrada fictícia e contrato de saída | Demonstração, copiável e disponível em PT/EN |
| LLMs | Autor relata experiência com Claude, Gemini, ChatGPT, modelos locais e fluxos agentic | Experiência declarada, acompanhada de protocolo de avaliação; sem comparação de desempenho inventada |
| Automação | Autor relata projetos com CRM, sites, Sheets, n8n, Make e Zapier | Escopo de atuação, fluxo ilustrativo e calculadora de economia estimada |
| Ferramentas internas | CRM próprio em vídeo, CRM de cliente publicado e histórico relatado de ferramentas internas | Links para entregas e demonstração |
| Dashboards e agentes | Experiência relatada pelo autor; CRM apresenta fluxo comercial | Contexto operacional e arquitetura demonstrativa de triagem, sem alegar agente ativo no site |
| Uso por terceiros | Autor relata projetos usados por empresas, imobiliárias, professores e cursos, incluindo bibliotecas de cursos e fluxos de pagamento/payouts | Descrição por setor, sem contagens de usuários nem associação de um resultado a cliente específico |
| Resultado mensurável | Autor informou mais de R$ 1 milhão de retorno comercial e aproximadamente R$ 50 mil de mídia nas operações acompanhadas | Histórico comercial agregado, sem atribuir o retorno a IA, CRM ou automação isoladamente |

## Cases disponíveis

### MVPLLK
- Problema: reunir indicadores de mídia dispersos e apoiar a análise na operação.
- Atuação: desenvolvimento de produto próprio, com módulo de Meta Ads e análise no CRM.
- Evidência pública: `/projetos/mvpllk`, aplicação em `https://mvpllk.vercel.app/` e vídeo demonstrativo do CRM com dados fictícios.
- Base da revisão técnica: código de sincronização, conexão de conta, agregação e análise com Gemini, e interface de indicadores e recomendações. O repositório é privado e não é linkado no site.
- Limite: o vídeo não é evidência de uma execução do módulo de análise. Nenhuma medição de adoção, economia de tempo ou impacto financeiro é atribuída ao módulo.

### Golden Brasil, operação interna
- Atuação informada pelo autor: desenvolvimento e aprimoramento de CRM, painéis e ferramentas comerciais internas.
- Evidência pública: site institucional. O material interno não é exibido.

### CRM próprio
- Problema apresentado: organizar oportunidades, etapas e próximos contatos.
- Atuação: desenvolvimento do produto pelo autor.
- Evidência: vídeo de 60 segundos em `portfolio-assets/videos/crm-llk-demo.mp4`.
- Limite: vídeo com dados demonstrativos; sem número de usuários, taxa de adoção ou ganho de horas informado.

### Vini Imóveis CRM
- Problema apresentado: centralizar leads, visitas, propostas e comissões.
- Atuação: CRM imobiliário para cliente.
- Evidência: `https://crm.viniciusmozzer.com.br/` e imagem já publicada no portfólio.
- Limite: acesso interno pode exigir login; não há validação independente de uso diário nem métricas de adoção.

### FIT Global
- Problema: aproveitar os objetivos, interesses e dificuldades do aluno para preparar aulas personalizadas de inglês sem tirar do mentor a decisão editorial.
- Atuação: vitrine pública, áreas de aluno e mentor, onboarding, geração e revisão de rascunhos, publicação de aulas e backend para contas, permissões, respostas e progresso.
- Evidência: case em `/projetos/fit-global`, captura da vitrine pública e `https://rudydaniel.com.br/`. A descrição técnica foi conferida na cópia local da plataforma.
- Limite: a captura mostra a vitrine, não as áreas autenticadas. Nenhum acesso interno, link de repositório, dado de aluno ou métrica de adoção é publicado no case.

### Golden Brasil
- Problema apresentado: reunir a apresentação institucional, os produtos e os canais de atendimento em um site.
- Atuação: desenvolvimento do site institucional pelo autor.
- Evidência: `https://goldenbrasil.com.br/novo/` e captura da página inicial no portfólio.
- Limite: sem métricas de uso ou conversão informadas.

### ZEROVCX
- Objetivo: reunir os ensaios fotográficos e os videoclipes de Victor Santos em um portfólio que passa do filme de abertura à galeria conforme a página rola.
- Atuação: galeria em React e TypeScript, rolagem com Lenis, inclinação das capas com o cursor e abertura das fotos com a Web Animations API. A descrição foi conferida no código do projeto.
- Evidência: `https://zerovcx.vercel.app/`, captura da abertura e prévia da rolagem em `portfolio-assets/videos/zerovcx-scroll.mp4`.
- Escopo: os 12 ensaios correspondem ao catálogo na data da captura. A prévia mostra a transição a partir da capa estática do filme, sem reproduzir o videoclipe.

### Guímel Roeher
- Problema apresentado: mostrar trabalhos e serviços de um editor de vídeo e videomaker de Balneário Camboriú.
- Atuação: desenvolvimento do portfólio pelo autor.
- Evidência: `https://guimelroeher.vercel.app/` e captura da página principal no portfólio.
- Limite: sem métricas de uso ou conversão informadas.

## Material reproduzível

- `portfolio-assets/lab/lead-triage.pt.md` e `lead-triage.en.md`: papel, contexto, entrada, tarefa, restrições, saída e aceite.
- `portfolio-assets/lab/llm-evaluation.pt.md` e `llm-evaluation.en.md`: hipótese, variantes, entradas, rubrica e registro de execução.
- A calculadora usa `execuções × (minutos antes - minutos depois) / 60`. O período de quatro semanas não é tratado como média de um mês de calendário.

## Dados necessários para ampliar a evidência

1. Automação: processo específico, frequência, minutos antes/depois, período observado e fonte do registro. Sem isso, não publicar horas como resultado realizado.
2. LLM: modelo/versão, configuração, entradas, saídas brutas, critérios e medições. O protocolo publicado ainda não é um experimento executado.
3. Uso: nome autorizado do case, função entregue, link ou captura, público e indicador de uso. Não inventar contagens.
4. Dashboards/agentes: captura ou demo, tarefa resolvida, ferramentas, limites de ação e métrica observada.
5. Pagamentos/payouts e bibliotecas de cursos: documentar o escopo específico antes de atribuir capacidades ou resultados a um produto.

## Atualizações

Ao adicionar conteúdo, manter os dois idiomas em `languages.js`. Separar estimativas e demonstrações dos resultados observados, preservar a copy sem travessões e não expor detalhes de bastidor na página pública.
