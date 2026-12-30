# Guia rápido de edição

Você não precisa mexer nos componentes. Só em **2 arquivos** e **1 pasta**.

## Onde editar cada coisa

| O que | Onde |
|---|---|
| Qualquer texto, título, parágrafo, lista | `src/data/content.ts` |
| Dados das entrevistas (Capítulo 6) | `src/data/content.ts` → lista `interviews` |
| Referências ABNT (Capítulo 9) | `src/data/content.ts` → lista `references` |
| Equipe, professor, disciplina | `src/data/content.ts` → objeto `credits` |
| Legenda, crédito e descrição de imagem | `src/data/media.ts` |
| Arquivos de imagem | pasta `public/images/` |
| Logo | `public/logo.png` |
| Cores | `tailwind.config.ts` e `src/app/globals.css` |

## Como corrigir um texto

1. Abra `src/data/content.ts`.
2. Use **Ctrl+F** e procure um pedaço do texto.
3. Mude o que está entre aspas. Salve.

Os capítulos estão em ordem e comentados (`CAPÍTULO 1` ... `CAPÍTULO 9`).
Cada capítulo tem um `status`: `"completo"`, `"rascunho"` ou `"estrutura"`.
Os quadros tracejados (`type: "pending"`) são lembretes: apague quando terminar.

## Como colocar uma imagem

1. Coloque o arquivo em `public/images/` com o nome esperado.
   Exemplo: `public/images/cap-02-waterfall.jpg`.
2. Abra `src/data/media.ts` e preencha `alt`, `caption` e `credit`.
3. Enquanto o arquivo não existir, o site mostra um quadro com o nome exato esperado.

Para usar outro nome de arquivo, mude o `src` em `media.ts`.
Para uma imagem nova: crie uma chave nova em `media.ts` e chame-a em um bloco
`{ type: "image", mediaKey: "sua-chave" }` no capítulo desejado.

## Entrevistas reais (Capítulo 6)

Em `interviews`, preencha `name`, `role`, `organization`, `date`, `intro`
e as `answer` de cada pergunta. Enquanto `name` estiver vazio, o card aparece
como "aguardando dados". Só use pessoas realmente entrevistadas e com autorização.

## Como rodar no computador

Precisa do Node.js 18.18 ou mais novo.

```bash
npm install     # só na primeira vez
npm run dev     # abre em http://localhost:3000
npm run build   # testa se está tudo certo para publicar
```
