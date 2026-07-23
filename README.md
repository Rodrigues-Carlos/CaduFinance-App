# Cadu Finance

Aplicação pessoal de controle financeiro, criada com React e Vite. Os dados são salvos localmente no navegador, sem conta, servidor ou envio de informações para terceiros.

## Recursos

- Dashboard com total de despesas do mês e gráficos mensais e por categoria.
- Cadastro de gastos à vista, parcelados e recorrentes.
- Cálculo automático da parcela atual, parcelas restantes e último mês de cobrança.
- Cartões criados automaticamente ao informar um cartão no lançamento; cada cartão mostra seus produtos vinculados.
- Aba Casa para despesas domésticas, incluindo itens marcados manualmente e nomes como água, luz e internet.
- Relatórios mensais com filtro de período, categorias e contas da casa.
- Linha do tempo dos compromissos dos próximos meses.
- Álbum de investimentos com metas sequenciais: R$ 10 mil, R$ 50 mil, R$ 100 mil, R$ 500 mil e R$ 1 milhão. A próxima meta fica bloqueada até a anterior ser concluída; o valor já investido é carregado automaticamente. Cada marcação registra a data e atualiza o gráfico de aportes mensais.

## Como abrir

Com o Node.js instalado, dê dois cliques em [Abrir Cadu Finance.bat](./Abrir%20Cadu%20Finance.bat). O navegador abrirá o endereço local automaticamente. Mantenha a janela aberta enquanto estiver usando o sistema.

Para desenvolvimento pelo terminal:

```bash
npm install
npm run dev
```

Para gerar a versão otimizada de produção:

```bash
npm run build
```

Os arquivos finais são criados na pasta `dist`.

## Dados e privacidade

Compras, cartões e investimentos são persistidos em IndexedDB no próprio navegador. Limpar os dados do site/navegador remove esses registros. O projeto ainda não possui sincronização entre computadores ou backup em nuvem.

## Tecnologias

- React 18
- Vite 5
- CSS responsivo sem bibliotecas de interface
- IndexedDB para persistência local

## Estrutura

```text
src/main.jsx       telas, regras de negócio e persistência
src/styles.css     estilos e responsividade
src/styles/tokens.js  tokens visuais
Abrir Cadu Finance.bat  inicialização local
```

## Próximas evoluções sugeridas

- Receitas, saldo e orçamento mensal configurável.
- Exportação e importação de backup em JSON.
- Autenticação e sincronização segura em nuvem.
- Integração bancária e importação de faturas.
