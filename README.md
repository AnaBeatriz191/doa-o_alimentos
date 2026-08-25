# Campanha do Bem — {"bia"}

Projeto web de campanha de arrecadação de alimentos, desenvolvido para a atividade de arquitetura em camadas.

## Autoria
- GitHub: `bia`
- Projeto: Campanha do Bem
- Instituição: SENAC Serra Talhada

## Funcionalidades
- Informações sobre a campanha;
- Cadastro de doador;
- Cadastro de alimentos;
- Registro de doação;
- Relacionamento entre doador e doação;
- Exibição dos dados cadastrados;
- Acessibilidade, FAQ, pontos de coleta e demais recursos da página original.

## Arquitetura
A parte de cadastro e registro utiliza a separação de responsabilidades:

**Controller → Service → Repository → Dados**

E as entidades ficam em **Model**.

- `src/model/models.js` — Doador, Endereco, Alimento e Doacao.
- `src/repository/repositories.js` — persistência usando `localStorage`.
- `src/service/doacaoService.js` — regras de negócio e validações.
- `src/controller/doacaoController.js` — eventos dos formulários e atualização da interface.

## UML
O diagrama dos relacionamentos está em `docs/diagrama-uml.puml`.

## Como executar
Abra `index.html` em um navegador. Os dados cadastrados ficam armazenados no `localStorage` do navegador.

> Observação: o projeto mantém o visual e o conteúdo-base da campanha fornecidos para a atividade, enquanto a área de cadastro/registro foi organizada em camadas para atender ao requisito de arquitetura.
