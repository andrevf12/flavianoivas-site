# Ateliê Flávia Vasco - Website

Este projeto é um site em **Next.js 13** com **TailwindCSS** para o Ateliê Flávia Vasco.

## Como rodar este projeto no VS Code

1. **Abra a pasta no VS Code**
   - No menu: *File > Open Folder* e escolha a pasta do projeto.

2. **Instale as dependências**
   - Abra o terminal integrado (Ctrl+`) e rode:
     ```bash
     npm install
     ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```
   - O site estará disponível em [http://localhost:3000](http://localhost:3000)

4. **Edite o código**
   - Páginas: `/pages`
   - Componentes: `/components`
   - Estilos globais: `/styles/globals.css`

5. **Próximos passos**
   - Substituir imagens de exemplo em `/data/products.js` pelas reais do ateliê.
   - Integrar formulário de contato funcional (e-mail ou API).
   - Avaliar integração com CMS ou loja online.

## Estrutura do Projeto

```
/pages
  |_ index.js
  |_ sobre.js
  |_ contato.js
  |_ vestidos/
       |_ index.js
       |_ [slug].js
/components
  |_ Header.js
  |_ ProductCard.js
/data
  |_ products.js
/styles
  |_ globals.css
package.json
next.config.js
postcss.config.js
tailwind.config.js
README.md
```

Este README agora estará presente diretamente no projeto, servindo como guia rápido para abrir, rodar e editar o site.