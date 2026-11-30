# Apoia Elas — Frontend

Frontend do MVP **Apoia Elas**, feito com [React](https://react.dev/) e [Vite](https://vitejs.dev/). Consome a API do backend em Java 21 / Spring Boot (repositório separado).

Requisitos e regras de negócio: [`docs/`](docs/).

## Pré-requisitos

- Node.js 18 ou superior (com npm), **ou**
- Docker e Docker Compose

## Variáveis de ambiente

Copie o arquivo de exemplo e ajuste se necessário. O arquivo `.env` fica fora do Git.

```bash
cp .env.example .env
```

| Variável | Descrição | Padrão |
|---|---|---|
| `VITE_API_URL` | URL base da API do backend | `http://localhost:8080/api` |

## Executando localmente

```bash
npm install
npm run dev
```

A aplicação fica disponível em http://localhost:5173.

Outros scripts:

- `npm run build`: gera a versão de produção em `dist/`
- `npm run preview`: serve localmente a versão gerada pelo build

## Executando com Docker

```bash
docker compose up --build
```

A aplicação fica disponível em http://localhost:5173 (servida pelo Nginx).

## Estrutura

As pastas de `src/features/` espelham os pacotes do backend:

```
src/
├── app/                # App, rotas e páginas gerais (início, 404)
├── features/
│   ├── contas/         # Cadastro, login, saída e permissões
│   ├── apoio/          # Consulta e gestão de programas gratuitos
│   ├── ofertas/        # Serviços, vagas e versões dos anúncios
│   └── moderacao/      # Fila, aprovação e devolução para correção
└── shared/
    ├── components/     # Componentes reutilizáveis (Layout etc.)
    ├── services/       # Cliente HTTP da API
    └── styles/         # Estilos globais
```

## Rotas

| Rota | Página | Acesso |
|---|---|---|
| `/` | Início | Público |
| `/apoio` | Apoio gratuito | Público |
| `/servicos-e-vagas` | Serviços e vagas | Público |
| `/entrar` | Login | Público |
| `/cadastro` | Cadastro de ofertante | Público |
| `/minhas-ofertas` | Ofertas do ofertante | Ofertante (a proteger) |
| `/moderacao` | Fila de moderação | Administrador (a proteger) |
