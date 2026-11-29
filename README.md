<p align="center">
  <img src="icones/icone-192.png" width="96" height="96" alt="Ícone do Cronômetro de Simulado">
</p>

<h1 align="center">Cronômetro de Simulado</h1>

<p align="center">
  Cronômetro de prova sem relógio na tela, registro de resultados e análise de desempenho<br>
  para simulados do <strong>ITA</strong> e do <strong>IME</strong>.
</p>

<p align="center">
  <a href="https://gustavoalvesb1.github.io/AppSimulado/"><strong>Abrir o app →</strong></a>
</p>

---

## O que é

Um app web (PWA) para treinar provas longas do jeito que elas acontecem de verdade: sem ficar olhando o relógio.
Durante a prova, um **bipe** toca a cada *adesivo de tempo* (5h, 4h, 3h… até 5 min restantes) e o adesivo é riscado.
Depois, você registra os acertos questão por questão e o app mostra **onde** e **por que** está perdendo pontos.

Funciona no navegador, pode ser **instalado** no celular ou no computador e abre **sem internet**.

## Funcionalidades

**Prova**
- Provas prontas do ITA 1ª fase e IME 1ª fase, ou crie a sua (duração, matérias, número de questões e adesivos de tempo).
- Adesivos de tempo restante com bipe; nenhum relógio visível durante a prova.
- Ao encerrar, escolha registrar ou não o resultado.

**Resultados**
- **Registrar:** acertou/errou por questão, se sabia a questão, motivo do erro e questões favoritas.
- **Desempenho:** evolução das notas, quadros por matéria, motivos dos erros, nota em 3 cenários e dicas do que mais recupera pontos.
- **Grupos** para separar as provas (ex.: Provas antigas, Ciclos), criados direto na tela com o **+** e reordenados arrastando.
- **2ª fase:** ciclos com as notas das dissertativas, Português e Redação, média prevista e metas.
- **Histórico** de todas as provas registradas.

**Estudos**
- **Hoje:** tarefas do dia (manhã e tarde) com ✓, direto na tela inicial.
- **Planejamento** semanal por matéria.
- **Edital** de Matemática, Física, Química e Português com o grau de cada tópico (Estudar · Revisar · OK) e a semana em que foi estudado.
- Cronômetro de estudo por matéria.

**App**
- Temas **Padrão** e **Editorial**, modo **Escuro/Claro** e várias cores de destaque.
- Vários **perfis** no mesmo aparelho, com backup e restauração em arquivo.
- **Conta Google (opcional):** sincroniza os perfis entre aparelhos.
- PWA instalável, com atalhos no ícone (Android): Tarefas de hoje, Registrar, Desempenho e Planejamento.

## Como usar

1. Abra **https://gustavoalvesb1.github.io/AppSimulado/**.
2. Escolha a prova e toque em **Começar Prova**.
3. Depois da prova, registre os acertos em **Resultados → Registrar**.
4. Acompanhe a evolução em **Desempenho**.

### Instalar como app

| Aparelho | Como instalar |
|---|---|
| **Android (Chrome)** | Abra o site → menu ⋮ → **Instalar app** (ou o aviso "Instalar" dentro do app). |
| **iPhone / iPad** | Abra no **Safari** → Compartilhar (□↑) → **Adicionar à Tela de Início**. |
| **Computador (Chrome/Edge)** | Ícone de instalar na barra de endereço. |

## Seus dados e privacidade

- Sem conta, **tudo fica só no seu aparelho** (armazenamento local do navegador).
- Entrando com Google, uma cópia dos seus perfis vai para o **Firebase (Google Cloud)**, numa pasta que **só a sua conta** pode ler e gravar.
- Você pode **excluir a conta e todos os dados da nuvem** pelo próprio app (Perfil e backup → Privacidade).
- O app não tem anúncios nem rastreadores.

## Tecnologia

- **Um único arquivo** `index.html` (HTML, CSS e JavaScript puros, sem framework e sem etapa de build).
- **PWA:** `manifest.webmanifest` + `sw.js` (service worker: página da rede primeiro, com cópia offline).
- **Firebase** (carregado sob demanda, só ao usar a conta): Authentication com Google, Cloud Firestore e App Check (reCAPTCHA v3).
- Hospedagem no **GitHub Pages**.

```
AppSimulado/
├── index.html            # o app inteiro
├── manifest.webmanifest  # nome, ícones, atalhos e abertura do app instalado
├── sw.js                 # service worker (funciona sem internet)
└── icones/               # ícones do app (32, 192, 512, maskable e Apple)
```

### Rodar localmente

Não precisa instalar nada além de um servidor estático:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`. (Abrir o `index.html` direto do disco também funciona, mas sem service worker e sem login.)

### Publicar uma versão nova

1. Substitua os arquivos alterados neste repositório e faça o commit/push.
2. Se mudou ícones ou o manifest, altere `VERSAO` em `sw.js` para os aparelhos baixarem de novo.

### Segurança

- A `apiKey` do Firebase no código é **pública por natureza** (identifica o projeto). Quem protege os dados são as **regras do Firestore** (cada conta só acessa a própria pasta, com limite de contas e de tamanho), o **App Check** e a restrição da chave por domínio.
- Chaves secretas **nunca** vão para este repositório.
- Encontrou uma falha de segurança? Avise de forma privada pela aba **Security** deste repositório, sem abrir uma issue pública.
