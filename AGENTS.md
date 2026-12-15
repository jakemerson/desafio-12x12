### Configurações locais de MCP em repositórios filhos

Antes de executar `git add`, fazer o primeiro commit ou dar `push`, inclua no `.gitignore` de cada repositório filho os caminhos dos arquivos locais de configuração de MCP. A regra vale também quando `.agents` vem da raiz por cópia ou link simbólico.

- Se `.agents` for um diretório, inclua `/.agents/mcp_config.json` e os demais caminhos de configurações locais de MCP. Preserve o versionamento dos arquivos sem segredos que o projeto mantém em `.agents/`.
- Se `.agents` inteiro for um link simbólico local, inclua `/.agents` sem barra final para ignorar o próprio link. Ao trocar o link por um diretório, substitua essa regra pelas regras específicas dos arquivos locais.
- Antes de publicar, execute `git check-ignore -q --no-index -- <caminho>` para confirmar que cada caminho está ignorado e `git ls-files -- <caminho>` para verificar o índice. Use `.agents` para o link e o caminho de cada configuração para os arquivos. A primeira consulta deve sair com código `0` e a segunda deve voltar vazia para os caminhos locais.
- Se `git ls-files` listar o link ou alguma configuração local, retire a entrada do índice preservando o arquivo local. Uma regra do `.gitignore` não remove entradas já rastreadas. Confira também os commits que serão enviados e suspenda o `push` se algum deles incluir esses caminhos.
