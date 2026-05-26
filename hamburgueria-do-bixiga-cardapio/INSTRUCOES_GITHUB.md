# 🚀 INSTRUÇÕES PARA PUBLICAR NO GITHUB

## ✅ STATUS ATUAL

**Repositório Git:** ✅ Inicializado e pronto  
**Branch:** `main`  
**Commit:** ✅ Realizado  
**Arquivos:** 9 arquivos prontos para push  

---

## 📦 ARQUIVOS QUE SERÃO ENVIADOS

✅ index.html (6.8 KB)  
✅ style.css (17 KB)  
✅ script.js (21 KB)  
✅ README.md (7.5 KB)  
✅ PUBLICACAO.md (6.7 KB)  
✅ GIT_COMMANDS.txt (1.3 KB)  
✅ INICIO_RAPIDO.txt (3.6 KB)  
✅ .gitignore  
✅ assets/README_LOGO.txt  

---

## 🔧 OPÇÃO 1: Criar Repositório pelo Terminal (RECOMENDADO)

Se você tem o GitHub CLI instalado no seu computador:

```bash
# 1. Entre no diretório do projeto
cd /workspaces/default/code/hamburgueria-do-bixiga-cardapio

# 2. Crie o repositório e faça push automático
gh repo create hamburgueria-do-bixiga-cardapio --public --source=. --remote=origin --push
```

Pronto! Seu repositório estará em:  
`https://github.com/SEU-USUARIO/hamburgueria-do-bixiga-cardapio`

---

## 🌐 OPÇÃO 2: Criar Repositório Manualmente

### Passo 1: Criar repositório no GitHub

1. Acesse: https://github.com/new
2. **Repository name:** `hamburgueria-do-bixiga-cardapio`
3. **Description:** `Cardápio online da Hamburgueria do Bixiga`
4. **Visibility:** Public (ou Private, se preferir)
5. **⚠️ IMPORTANTE:** NÃO marque "Add a README file"
6. **⚠️ IMPORTANTE:** NÃO adicione .gitignore ou licença
7. Clique em **"Create repository"**

### Passo 2: Conectar e fazer push

Copie e execute estes comandos (substitua SEU-USUARIO):

```bash
# Entre no diretório (se ainda não estiver)
cd /workspaces/default/code/hamburgueria-do-bixiga-cardapio

# Conectar ao repositório remoto
git remote add origin https://github.com/SEU-USUARIO/hamburgueria-do-bixiga-cardapio.git

# Fazer push para o GitHub
git push -u origin main
```

### Passo 3: Verificar

Acesse o link do seu repositório e confirme que todos os arquivos foram enviados.

---

## 📱 PUBLICAR NO GITHUB PAGES (Site Grátis)

Após fazer o push, publique o site gratuitamente:

### No GitHub:

1. Vá para o repositório: `https://github.com/SEU-USUARIO/hamburgueria-do-bixiga-cardapio`
2. Clique em **Settings** (Configurações)
3. No menu lateral, clique em **Pages**
4. Em "Source", selecione:
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Clique em **Save**
6. Aguarde 2-5 minutos
7. Seu site estará online em:  
   `https://SEU-USUARIO.github.io/hamburgueria-do-bixiga-cardapio`

---

## 🌍 OPÇÃO 3: PUBLICAR EM HOSPEDAGEM PAGA

### Hospedagens Recomendadas:

- **Hostinger** - R$ 7,99/mês - https://hostinger.com.br
- **HostGator** - R$ 12,90/mês - https://hostgator.com.br
- **Locaweb** - R$ 14,90/mês - https://locaweb.com.br

### Passo a Passo:

#### 1. Contratar Hospedagem e Domínio

- Escolha um plano de hospedagem
- Registre um domínio (ex: `hamburgueriadobixiga.com.br`)
- Aguarde ativação (geralmente 24-48h)

#### 2. Acessar o Painel de Controle

- Faça login no painel da hospedagem (geralmente cPanel)
- Procure por "Gerenciador de Arquivos" ou "File Manager"

#### 3. Fazer Upload dos Arquivos

**Método A: Via Gerenciador de Arquivos (cPanel)**

1. Abra o "Gerenciador de Arquivos"
2. Navegue até a pasta `public_html` ou `www`
3. **IMPORTANTE:** Delete qualquer arquivo de exemplo (index.html padrão)
4. Clique em "Upload" ou "Enviar Arquivos"
5. Selecione TODOS os arquivos do projeto:
   - index.html
   - style.css
   - script.js
   - README.md (opcional)
   - PUBLICACAO.md (opcional)
   - GIT_COMMANDS.txt (opcional)
6. Faça upload também da pasta `assets/` (se você tiver o logo)
7. Aguarde o upload completar

**Método B: Via FTP (FileZilla)**

1. Baixe e instale o FileZilla: https://filezilla-project.org
2. Conecte usando as credenciais FTP fornecidas pela hospedagem:
   - **Host:** ftp.seudominio.com.br
   - **Usuário:** fornecido pela hospedagem
   - **Senha:** fornecida pela hospedagem
   - **Porta:** 21
3. No painel direito, navegue até `public_html` ou `www`
4. No painel esquerdo, navegue até a pasta do projeto no seu computador
5. Selecione todos os arquivos e arraste para o servidor
6. Aguarde a transferência completar

#### 4. Configurar Permissões (se necessário)

Alguns servidores exigem permissões específicas:

```bash
# Arquivos HTML, CSS, JS: 644
# Pastas: 755
```

No cPanel, clique com botão direito > "Change Permissions" e defina:
- Arquivos: 644
- Pastas: 755

#### 5. Testar o Site

Acesse seu domínio no navegador:
- `http://seudominio.com.br`
- `https://seudominio.com.br` (se tiver SSL instalado)

---

## 🔒 CONFIGURAR SSL (HTTPS) - IMPORTANTE!

A maioria das hospedagens oferece SSL grátis via Let's Encrypt:

1. No cPanel, procure por "SSL/TLS" ou "Let's Encrypt"
2. Selecione seu domínio
3. Clique em "Instalar SSL Grátis"
4. Aguarde 5-10 minutos
5. Seu site estará acessível via `https://`

---

## 🔄 ATUALIZAÇÕES FUTURAS

### Método 1: Atualizar via GitHub + Download

1. Edite o código localmente
2. Faça commit e push para o GitHub:
   ```bash
   git add .
   git commit -m "Descrição da alteração"
   git push
   ```
3. Baixe o repositório do GitHub
4. Faça upload dos arquivos atualizados na hospedagem

### Método 2: Editar direto no cPanel

1. Acesse o Gerenciador de Arquivos
2. Clique com botão direito no arquivo
3. Selecione "Edit" ou "Editar"
4. Faça as alterações
5. Salve

### Método 3: Deploy Automático (Avançado)

Configure deploy automático do GitHub para sua hospedagem usando:
- GitHub Actions
- Webhooks
- DeployHQ
- Buddy.works

---

## ✅ CHECKLIST DE PUBLICAÇÃO

Antes de publicar, verifique:

- [ ] Logo adicionado na pasta `assets/`
- [ ] Testado localmente (abriu index.html no navegador)
- [ ] Login admin funciona (admin/bixiga123)
- [ ] Todas as seções do cardápio aparecem
- [ ] Menu mobile funciona (hambúrguer)
- [ ] Edição inline funciona (após login)
- [ ] Exportar/Importar JSON funciona
- [ ] PDF é gerado (após login)
- [ ] Informações de contato estão corretas
- [ ] Responsivo em diferentes tamanhos de tela
- [ ] Push para GitHub realizado
- [ ] Arquivos enviados para hospedagem
- [ ] Site acessível pelo domínio
- [ ] SSL configurado (HTTPS)

---

## 📞 INFORMAÇÕES IMPORTANTES

### Login Admin:
- **Usuário:** `admin`
- **Senha:** `bixiga123`

⚠️ **Para alterar a senha:**  
Edite o arquivo `script.js`, linha ~15:
```javascript
const ADMIN_CREDENTIALS = {
    username: "seu-usuario",
    password: "sua-senha-segura"
};
```

### Dados do Cardápio:
Os dados são salvos no **localStorage do navegador**.  
Para backup, use a função "Exportar JSON" no modo admin.

---

## 🆘 PROBLEMAS COMUNS

### "Permissão negada" no push

```bash
# Use HTTPS com token ou SSH
git remote set-url origin https://SEU-TOKEN@github.com/SEU-USUARIO/hamburgueria-do-bixiga-cardapio.git
```

### Arquivos não aparecem na hospedagem

- Verifique se enviou para a pasta correta (`public_html`)
- Limpe o cache do navegador (Ctrl+Shift+R)
- Verifique as permissões dos arquivos (644)

### Logo não aparece

- Certifique-se de que o arquivo está em `assets/logo_bixiga_fundo_transparente.png`
- Verifique se o nome está exatamente igual (case-sensitive)
- Faça upload da pasta `assets/` completa

### Site não carrega CSS/JS

- Verifique se todos os arquivos foram enviados
- Confirme que `style.css` e `script.js` estão na mesma pasta que `index.html`
- Limpe o cache do navegador

---

## 📚 DOCUMENTAÇÃO ADICIONAL

- **README.md** - Manual completo do projeto
- **PUBLICACAO.md** - Guia detalhado de publicação
- **GIT_COMMANDS.txt** - Comandos Git úteis

---

## 🎉 CONCLUSÃO

Seu cardápio digital está pronto para ser publicado!

Escolha uma das opções acima:
1. **GitHub Pages** - Grátis, rápido, ideal para testes
2. **Hospedagem Paga** - Domínio próprio, profissional

**Boa sorte com sua hamburgueria online!** 🍔

---

💡 **Dica:** Compartilhe o link do cardápio nas redes sociais e no WhatsApp Business!
