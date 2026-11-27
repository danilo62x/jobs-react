# Job Board / React

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Plataforma de recrutamento (job board) em React 19 + Tailwind: site público (busca de vagas, detalhe, candidatura, empresas) e painel do recrutador (ATS) com dashboard (vagas abertas, candidatos, contratações, funil), gestão de vagas, pipeline de candidatos (kanban) e empresas. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Busca de vagas + detalhe + candidatura
- ATS: pipeline de candidatos (kanban)
- Gestão de vagas e empresas
- Dashboard: vagas, candidatos, funil
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Vagas: Busca e filtros
- Candidatura: Detalhe da vaga
- Pipeline: Kanban de candidatos
- Dashboard: Funil e contratações

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS v4
- Zustand
- React Router 7
- ApexCharts
- Formik

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `recrutador@vagas.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, jobs, layout, ui
├── data/
├── hooks/
├── i18n/  locales
├── lib/
├── pages/  app, public
├── stores/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- Vue 3: https://github.com/danilo62x/jobs-vue3
- Angular 19: https://github.com/danilo62x/jobs-angular
- Laravel 11: https://github.com/danilo62x/jobs-laravel
- HTML estático: https://github.com/danilo62x/jobs-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
