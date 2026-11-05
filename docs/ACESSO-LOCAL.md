# Executar no computador e acessar pelo celular

O computador e o celular precisam estar na mesma rede Wi-Fi.

1. Com o Docker Desktop aberto, inicie o banco criado para este projeto:

   ```powershell
   docker start todo-localhost-db
   ```

2. Em um terminal na pasta `todo-backend`:

   ```powershell
   $env:DB_PORT='5433'
   npm.cmd run start:dev
   ```

3. Em outro terminal na pasta `todo-frontend`:

   ```powershell
   npm.cmd run dev
   ```

No computador, abra http://localhost:5173. No celular, use o endereço `Network` exibido pelo Vite. O IP pode mudar ao reconectar à rede. Mantenha o computador ligado e os dois terminais em execução.

Se o Windows solicitar acesso à rede, permita para sua rede privada. Redes de convidados podem impedir a comunicação entre dispositivos.

O frontend encaminha `/api` para a API local na porta 3000. Assim, o celular só precisa acessar a porta 5173. O banco fica no volume Docker `todo-localhost-data`, separado do banco de outros projetos. Esta configuração é para desenvolvimento local.

## Funções do quadro

- Busca por título e descrição, ignorando acentos.
- Filtro por status e ordenação por título ou data de criação.
- Modo foco: mostra a tarefa em andamento mais antiga; se não houver, mostra a pendência mais antiga. O modo foco usa todas as tarefas, independentemente dos filtros do quadro.
- Mudança de status pelo seletor do cartão ou pela alça de arraste.
- Exportação das tarefas em JSON.
- Confirmação antes de excluir uma tarefa.

Em telas de até 640 pixels, o quadro apresenta uma coluna por linha. Os botões dos cartões ficam sempre visíveis e os campos de texto usam fonte de 16 pixels.
