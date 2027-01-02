# Skills: o que é só deste repositório

Várias skills daqui têm o mesmo nome de skills do [home-repo](https://github.com/itsfromvinicius/home-repo) e podem ser trocadas por elas. As regras abaixo são deste repositório: valem com a skill daqui ou com a de lá, e vencem o que a skill disser de diferente.

## Revisão sem outro agente

Sem uma ferramenta de sub-agente, ou quando o brief proíbe abrir agentes, o revisor faz os dois eixos do `/code-review` (Standards e Spec) em duas passadas seguidas. Cada passada é escrita num arquivo antes de a outra começar, e o registro diz que foram duas passadas do mesmo revisor. O revisor não pode ser o autor: o check `Registro da PR` recusa.

## Registro da revisão

O registro é publicado na PR pelo comando em Node, não por um registrador em Python:

```bash
node scripts/ci/registrar-na-pr.js revisao --pr <número> --head <SHA inteiro revisado> \
  --autor <quem escreveu> --revisor <quem revisou> --risco baixa|media|alta \
  --nota <arquivo com os achados> --publicar
```

Sem `--veredito` o registro sai como `CLEAN`; quando há achado a consertar antes da mescla, passe `--veredito FINDINGS`. Sem `--publicar` é um ensaio e nada é escrito no GitHub. O resto está em `node scripts/ci/registrar-na-pr.js --help`.

## O que barra a mescla

Vale a seção "What blocks a merge" do [`CODING_STANDARDS.md`](../../CODING_STANDARDS.md#what-blocks-a-merge), mesmo que a skill dê outra nota aos achados:

- barra: achado ALTA, ou regressão contra a `main`;
- conserta na própria PR se for barato: achado MÉDIA que o diff traz;
- vira issue: todo o resto.

## Glossário

O glossário é o [`glossary.md`](../../glossary.md) da raiz, o único. Não crie outro, com qualquer nome que a skill use. Como as skills leem a documentação de domínio: [`domain.md`](domain.md).

## ADR substituído

O ADR substituído fica em `docs/adr/`, com o frontmatter `status: superseded by ADR-NNNN`. Não o apague, mesmo que a skill mande.

## PRs de fora na triagem

PR de fora não conta como pedido: a triagem não a trata como issue. É a opção "PRs as a request surface: no" do [`issue-tracker.md`](issue-tracker.md#pull-requests-as-a-triage-surface), e vale também para uma skill que não leia essa opção.

## Skills próprias daqui

A atualização que vem do home-repo não toca nestas:

- em `.agents/skills/`, ligadas de `.claude/skills/`: `boas-vindas`, `configuracoes`, `e2e-suite`, `minerar-foto`, `overlay`, `painel-anki`, `painel-frases`, `popup`, `veio-componentes`, `verificar-historico`, `verify-perpetualminer`;
- só em `.claude/skills/`: `delete-comment`, `improve-codebase-architecture`, `setup-matt-pocock-skills`.

Duas delas dependem de skills que têm par no home-repo, e a troca não pode quebrar isso:

- `delete-comment` cita `.claude/skills/domain-modeling/ADR-FORMAT.md`: o caminho precisa continuar válido;
- `improve-codebase-architecture` chama `codebase-design` pela ferramenta Skill: se a versão trocada tiver `disable-model-invocation: true`, passe a citar o arquivo pelo caminho.
