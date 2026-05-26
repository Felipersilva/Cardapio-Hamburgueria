# 🍔 Hamburgueria do Bixiga - Cardápio Online

Cardápio digital completo com sistema de edição admin, desenvolvido em HTML, CSS e JavaScript puro.

## 🎨 Características

- ✅ Visual dark com cores vibrantes (vermelho, laranja, amarelo, verde)
- ✅ Design responsivo (desktop e mobile)
- ✅ Navegação sticky com 8 seções
- ✅ Sistema de login admin
- ✅ Edição inline de todos os textos, preços e descrições
- ✅ Persistência de dados via localStorage
- ✅ Exportar/Importar cardápio em JSON
- ✅ Baixar cardápio em PDF
- ✅ Restaurar cardápio original
- ✅ Adicionar, duplicar e remover itens

## 📁 Estrutura do Projeto

```
hamburgueria-do-bixiga-cardapio/
├── index.html          # Estrutura HTML principal
├── style.css           # Estilos e layout
├── script.js           # Funcionalidades JavaScript
├── README.md           # Este arquivo
└── assets/             # Pasta para imagens
    └── logo_bixiga_fundo_transparente.png
```

## 🚀 Como Rodar Localmente

### Opção 1: Abrir direto no navegador

1. Baixe todos os arquivos do projeto
2. Coloque o logo `logo_bixiga_fundo_transparente.png` na pasta `assets/`
3. Abra o arquivo `index.html` no seu navegador

### Opção 2: Com servidor local (recomendado)

Se você tem Python instalado:

```bash
# Python 3
python -m http.server 8000

# Abra no navegador: http://localhost:8000
```

Se você tem Node.js instalado:

```bash
# Instale o servidor
npm install -g http-server

# Execute
http-server

# Abra no navegador: http://localhost:8080
```

## 🔐 Acessar Modo Admin

### Credenciais de Login

- **Usuário:** `admin`
- **Senha:** `bixiga123`

### Como entrar no modo admin

1. Clique no botão **"Editar Cardápio"** no canto superior direito (desktop) ou no menu hambúrguer (mobile)
2. Digite as credenciais acima
3. Após login, aparecerá a barra admin no topo da página

⚠️ **IMPORTANTE:** Este login é apenas para protótipo/front-end. Para uso real em produção, implementar autenticação segura com backend, Supabase ou Firebase.

## ✏️ Como Editar o Cardápio

### Edição Inline

No modo admin, você pode clicar diretamente em qualquer texto para editar:

- Títulos das seções
- Subtítulos
- Nomes dos produtos
- Descrições
- Preços
- Informações de contato

### Gerenciar Itens

Cada card de produto tem botões para:

- **Duplicar:** Cria uma cópia do item
- **Remover:** Remove o item (pede confirmação)

Cada seção tem botão:

- **Adicionar Item:** Cria um novo item na seção

### Salvar Alterações

As alterações são salvas automaticamente no localStorage do navegador quando você:

- Edita um campo
- Adiciona/remove/duplica um item
- Clica no botão "💾 Salvar" na barra admin

## 📥 Exportar/Importar Cardápio

### Exportar JSON

1. No modo admin, clique em **"📤 Exportar JSON"**
2. Um arquivo `cardapio-bixiga.json` será baixado
3. Use este arquivo como backup ou para transferir para outro dispositivo

### Importar JSON

1. No modo admin, clique em **"📥 Importar JSON"**
2. Selecione um arquivo JSON válido (exportado anteriormente)
3. O cardápio será atualizado com os dados importados

### Restaurar Original

1. No modo admin, clique em **"🔄 Restaurar Original"**
2. Confirme a ação
3. O cardápio volta ao estado inicial (dados padrão)

## 📄 Baixar PDF

1. Faça login no modo admin
2. Clique em **"📄 Baixar PDF"** na barra admin
3. Abrirá a janela de impressão do navegador
4. Selecione "Salvar como PDF" ou imprima diretamente

**Nota:** O PDF não mostra elementos de edição, apenas o cardápio limpo.

## 🌐 Publicar na Hospedagem

### Hospedagens Gratuitas Recomendadas

#### 1. GitHub Pages (Recomendado)

```bash
# 1. Crie um repositório no GitHub
# 2. Faça upload dos arquivos ou use os comandos:

git init
git add .
git commit -m "Cardápio online Hamburgueria do Bixiga"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/hamburgueria-do-bixiga-cardapio.git
git push -u origin main

# 3. Vá em Settings > Pages
# 4. Selecione branch "main" e pasta "root"
# 5. Salve e aguarde alguns minutos
# 6. Seu site estará em: https://SEU-USUARIO.github.io/hamburgueria-do-bixiga-cardapio
```

#### 2. Netlify

1. Acesse [netlify.com](https://www.netlify.com)
2. Arraste a pasta do projeto para a área de upload
3. Pronto! Seu site estará online

#### 3. Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login e clique em "New Project"
3. Importe do GitHub ou faça upload manual
4. Deploy automático

#### 4. Render

1. Acesse [render.com](https://render.com)
2. Crie uma nova "Static Site"
3. Conecte seu repositório GitHub
4. Deploy automático

### Hospedagem Paga

Para hospedagem com domínio próprio:

- **Hostinger** (a partir de R$ 7,99/mês)
- **HostGator** (a partir de R$ 12,90/mês)
- **Locaweb** (a partir de R$ 14,90/mês)

#### Passos para hospedagem paga:

1. Contrate o plano de hospedagem
2. Registre um domínio (ex: `hamburgueriadobixiga.com.br`)
3. Acesse o painel de controle (cPanel)
4. Vá em "Gerenciador de Arquivos"
5. Navegue até a pasta `public_html` ou `www`
6. Faça upload de todos os arquivos do projeto
7. Acesse seu domínio no navegador

## 📋 Estrutura dos Dados (JSON)

O arquivo exportado tem esta estrutura:

```json
{
  "heroTitle": "Hamburgueria do Bixiga",
  "heroSubtitle": "Os melhores hambúrgueres artesanais de São Paulo",
  "heroButton": "Ver Cardápio",
  "contactPhone": "(11) 98765-4321",
  "contactInstagram": "@hamburgueriadobixiga",
  "contactAddress": "Rua Treze de Maio, 123 - Bixiga, São Paulo - SP",
  "footerText": "© 2026 Hamburgueria do Bixiga - Todos os direitos reservados",
  "sections": [
    {
      "id": "lanches",
      "title": "🍔 Lanches Artesanais",
      "subtitle": "Hambúrgueres feitos com ingredientes selecionados",
      "items": [
        {
          "id": 1,
          "name": "Bixiga Classic",
          "description": "Hambúrguer 180g, queijo cheddar...",
          "price": "R$ 28,00"
        }
      ]
    }
  ]
}
```

## 🎨 Personalização de Cores

Para alterar as cores do tema, edite as variáveis CSS em `style.css`:

```css
:root {
    --black: #050505;
    --dark: #0B0B0B;
    --red-neon: #FF2A1F;
    --orange-neon: #FF9F1C;
    --yellow-neon: #FFC83D;
    --green-neon: #39FF14;
    --cream: #FFF3CF;
    --muted: #B9AFA3;
}
```

## 🔧 Solução de Problemas

### As alterações não estão sendo salvas

- Verifique se o navegador permite localStorage
- Limpe o cache do navegador
- Tente em modo anônimo para testar

### O logo não aparece

- Certifique-se de que o arquivo está em `assets/logo_bixiga_fundo_transparente.png`
- Verifique se o nome do arquivo está correto
- Teste com outro formato de imagem (PNG, JPG, SVG)

### O PDF não está funcionando

- Verifique se está logado no modo admin
- Tente em outro navegador
- Use Chrome ou Firefox para melhores resultados

### Menu mobile não abre

- Limpe o cache do navegador
- Verifique se o JavaScript está habilitado
- Teste em outro dispositivo

## 📱 Compatibilidade

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera
- ✅ Navegadores móveis (iOS e Android)

## 📞 Suporte

Para dúvidas ou problemas:

1. Verifique a seção "Solução de Problemas" acima
2. Revise o código dos arquivos HTML, CSS e JS
3. Teste em outro navegador

## 📄 Licença

Este projeto foi desenvolvido para a Hamburgueria do Bixiga. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para os amantes de hambúrguer**

🍔 Bom apetite!
