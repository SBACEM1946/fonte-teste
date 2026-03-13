# Sbacem_Portal_HML

## Como Gerar o Arquivo .WAR para Este Projeto

Este documento fornece um passo a passo detalhado para que qualquer desenvolvedor que venha a trabalhar no projeto possa entender como gerar o arquivo .WAR a partir do código-fonte.

### Pré-requisitos

Antes de iniciar o processo de geração do .WAR, certifique-se de que os seguintes itens estejam instalados e configurados:

- **Java Development Kit (JDK)**: Versão 8 ou superior.
- **Apache Maven**: Ferramenta de build usada neste projeto.
- **IDE (opcional)**: IntelliJ IDEA, Eclipse ou qualquer IDE de sua preferência.
- **Variáveis de ambiente**: Certifique-se de que `JAVA_HOME` e `MAVEN_HOME` estejam configurados corretamente.

### Passos para Gerar o Arquivo .WAR

#### 1. Clonar o Repositório

Faça o clone do repositório do GitHub para sua máquina local:

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_DIRETORIO_CLONADO>
```

#### 2. Atualizar Dependências (opcional)

Se necessário, atualize as dependências do projeto:

```bash
mvn clean install
```

#### 3. Compilar o Projeto

Para compilar o projeto e garantir que todos os arquivos estão corretos:

```bash
mvn compile
```

#### 4. Executar Testes (opcional)

Se houver testes configurados, execute-os para garantir que o projeto está estável:

```bash
mvn test
```

#### 5. Gerar o Arquivo .WAR

Execute o seguinte comando para gerar o arquivo .WAR:

```bash
mvn package
```

Após a execução bem-sucedida do comando, o arquivo .WAR será gerado no diretório `target/`.

#### 6. Verificar o Arquivo Gerado

Confirme a existência do arquivo .WAR:

```bash
ls target/*.war
```

O nome padrão será algo como `<nome-do-projeto>.war`, conforme definido no arquivo `pom.xml`.

## Deploy do .WAR

Se desejar fazer o deploy manual do arquivo .WAR em um servidor local de aplicação, como o Apache Tomcat:

1. Copie o arquivo .WAR para o diretório `webapps/` do Tomcat:

   ```bash
   cp target/<nome-do-arquivo>.war <CAMINHO_DO_TOMCAT>/webapps/
   ```

2. Inicie ou reinicie o Tomcat para que o deploy seja realizado automaticamente:

   ```bash
   <CAMINHO_DO_TOMCAT>/bin/startup.sh
   ```

   A aplicação estará acessível pelo navegador em `http://localhost:8080/<nome-da-aplicacao>`.

### Dicas Adicionais
- Caso deseje testar no servidor de homologação, suba o .war via postman no seguinte link: `https://socbras134208.fluig.cloudtotvs.com.br:2200/upf/rest/service/upload?fileName=portalsbacem.war`


- Verifique o arquivo `pom.xml` para ajustes em configurações como o nome do .WAR e dependências adicionais.
- Para ambientes de produção, garanta que todas as configurações de segurança e performance estejam corretas.

Se houver dúvidas ou ajustes necessários, consulte o responsável pelo projeto ou a documentação oficial do Apache Maven.

