# Sistema de Controle de Estoque

Projeto de controle de estoque com frontend em React e API em NestJS, Prisma e PostgreSQL.

## Backend

O backend fica em `appEstoque/backend`. As rotas dos módulos de produtos e movimentações são:

| Método | Rota | Descrição |
|---|---|---|
| GET | `/produtos` | Lista produtos por nome, incluindo categoria |
| GET | `/produtos/:id` | Consulta produto por ID, incluindo categoria |
| POST | `/produtos` | Cadastra produto |
| DELETE | `/produtos/:id` | Remove produto sem movimentações |
| GET | `/movimentacoes` | Lista movimentações da mais recente para a mais antiga, com produto e categoria |
| POST | `/movimentacoes` | Registra entrada ou saída e atualiza o estoque atomicamente |

### Requisitos

- Node.js e npm
- Docker com Docker Compose

### Executar

No diretório `appEstoque`, inicie o PostgreSQL. Neste projeto a porta externa é 5433, pois a 5432 pode já estar ocupada por um PostgreSQL local:

```bash
sudo docker compose up -d
sudo docker compose ps
```

O arquivo `appEstoque/backend/.env` já deve conter:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/estoque?schema=public"
```

Instale as dependências, aplique a migration, carregue os dados iniciais e inicie a API:

```bash
npm ci
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

A API fica disponível em `http://localhost:3000`. As requisições inválidas retornam HTTP 400; IDs ou categorias/produtos inexistentes retornam 404; a remoção de produto com movimentações retorna 409. Saídas acima do estoque também retornam 400 e não gravam movimentação nem alteram estoque.

## Frontend

Para abrir a interface, em outro terminal entre em `appEstoque/frontend` e execute:

```bash
npm ci
npm run dev
```

Abra `http://localhost:5173` e entre com `professor@ifpr.edu.br` / `123456`. Atualmente, as telas usam os dados simulados em `src/api/mockData.ts`; as alterações feitas na interface não são enviadas para a API NestJS nem persistidas no PostgreSQL.

### Exemplos de requisição

Cadastrar produto:

```json
{
  "nome": "Suco de Uva",
  "preco": 6.00,
  "quantidade": 10,
  "categoriaId": 1
}
```

Registrar entrada ou saída:

```json
{
  "produtoId": 1,
  "tipo": "ENTRADA",
  "quantidade": 10
}
```

## Evidências das rotas

Com a API rodando, use Insomnia, Postman ou ferramenta equivalente e faça capturas mostrando método, URL, corpo enviado (quando houver), status e resposta. Inclua uma imagem para cada rota da tabela e pelo menos estes erros: `GET /produtos/999` (404) e uma movimentação de saída acima do estoque (400). Salve as imagens em `docs/evidencias/` e insira-as aqui, por exemplo:

```markdown
![GET produtos](docs/evidencias/get-produtos.png)
```
