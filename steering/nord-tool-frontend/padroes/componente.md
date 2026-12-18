# Componente

## Regras

- Arquivo `src/react-app/components/<recurso>/<Nome>.tsx` com `export default function <Nome>(props)`. Componente usado por vários recursos fica em `components/` ou `components/comum/`.
- Props tipadas numa `interface <Nome>Props`, com comentário `/** */` no callback cujo momento não é óbvio (`onAlterado`: "chamado após qualquer mudança, para a página recarregar a lista").
- O componente recebe dados e devolve eventos (`onSalvo`, `onFechar`). Ele pode chamar o service do recurso para a própria ação (salvar no modal), mas quem recarrega a lista é a página.
- Ação assíncrona com estado `ocupado` (botão desabilitado) e `erro` exibido perto da ação; limpe o erro ao tentar de novo.
- Reaproveite as peças existentes: `ModalBase` e `classeInput` (`components/casamento/`), `ColumnFilter`, antes de criar outra.
- Acessibilidade: `label` em todo campo, botão com texto ou `aria-label`, foco e teclado funcionando no modal.
- Estilo com classes do Tailwind; cor e espaçamento seguem os componentes vizinhos.

## Exemplo

`components/caixinha/ResponsaveisModal.tsx`:

```tsx
interface ResponsaveisModalProps {
  responsaveis: CaixinhaResponsavel[];
  /** Chamado após qualquer mudança, para a página recarregar a lista. */
  onAlterado: () => void;
  onFechar: () => void;
}

const executar = async (acao: () => Promise<void>) => {
  setOcupado(true);
  setErro(null);
  try {
    await acao();
    onAlterado();
  } catch (e) {
    setErro(e instanceof Error && e.message ? e.message : "Não foi possível salvar.");
  } finally {
    setOcupado(false);
  }
};
```

## Não faça

- `any` nas props, ou props opcionais para contornar tipo.
- Regra de negócio ou formatação de dinheiro e data dentro do JSX; chame a função de `utils/`.
- Dependência nova de UI sem pedido.
