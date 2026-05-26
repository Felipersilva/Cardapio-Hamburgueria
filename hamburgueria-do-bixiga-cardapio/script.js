// Menu Data - Cardápio completo da Hamburgueria do Bixiga
let menuData = {
    heroTitle: "Hamburgueria do Bixiga",
    heroSubtitle: "Os melhores hambúrgueres artesanais de São Paulo",
    heroButton: "Ver Cardápio",
    contactPhone: "(11) 98765-4321",
    contactInstagram: "@hamburgueriadobixiga",
    contactAddress: "Rua Treze de Maio, 123 - Bixiga, São Paulo - SP",
    footerText: "© 2026 Hamburgueria do Bixiga - Todos os direitos reservados",
    sections: [
        {
            id: "lanches",
            title: "🍔 Lanches Artesanais",
            subtitle: "Hambúrgueres feitos com ingredientes selecionados",
            items: [
                {
                    id: 1,
                    name: "Bixiga Classic",
                    description: "Hambúrguer 180g, queijo cheddar, alface, tomate, cebola caramelizada e molho especial",
                    price: "R$ 28,00"
                },
                {
                    id: 2,
                    name: "Bacon Lovers",
                    description: "Hambúrguer 180g, bacon crocante, queijo, cebola crispy e barbecue",
                    price: "R$ 32,00"
                },
                {
                    id: 3,
                    name: "Duplo Smash",
                    description: "Dois hambúrgueres smash 120g cada, queijo americano, picles e molho da casa",
                    price: "R$ 35,00"
                },
                {
                    id: 4,
                    name: "Picanha Burger",
                    description: "Hambúrguer de picanha 200g, queijo prato, rúcula, tomate seco e maionese de alho",
                    price: "R$ 38,00"
                }
            ]
        },
        {
            id: "veganos",
            title: "🌱 Opções Veganas",
            subtitle: "Deliciosos e 100% plant-based",
            items: [
                {
                    id: 5,
                    name: "Veggie Smash",
                    description: "Hambúrguer vegetal de grão de bico, alface, tomate, cebola roxa e maionese vegana",
                    price: "R$ 26,00"
                },
                {
                    id: 6,
                    name: "Cogumelo Portobello",
                    description: "Portobello grelhado, queijo vegano, rúcula, tomate e pesto de manjericão",
                    price: "R$ 29,00"
                }
            ]
        },
        {
            id: "adicionais",
            title: "➕ Adicionais",
            subtitle: "Turbine seu lanche",
            items: [
                {
                    id: 7,
                    name: "Bacon Extra",
                    description: "Porção generosa de bacon crocante",
                    price: "R$ 6,00"
                },
                {
                    id: 8,
                    name: "Cheddar Cremoso",
                    description: "Queijo cheddar cremoso extra",
                    price: "R$ 5,00"
                },
                {
                    id: 9,
                    name: "Cebola Crispy",
                    description: "Cebola empanada e crocante",
                    price: "R$ 4,00"
                },
                {
                    id: 10,
                    name: "Ovo Frito",
                    description: "Ovo frito com gema mole",
                    price: "R$ 3,50"
                }
            ]
        },
        {
            id: "porcoes",
            title: "🍟 Porções",
            subtitle: "Acompanhamentos irresistíveis",
            items: [
                {
                    id: 11,
                    name: "Batata Frita",
                    description: "Batatas rústicas crocantes com sal de parrilla",
                    price: "R$ 15,00"
                },
                {
                    id: 12,
                    name: "Onion Rings",
                    description: "Anéis de cebola empanados com molho barbecue",
                    price: "R$ 18,00"
                },
                {
                    id: 13,
                    name: "Nuggets Artesanais",
                    description: "10 unidades de nuggets caseiros com molho à escolha",
                    price: "R$ 22,00"
                }
            ]
        },
        {
            id: "sobremesa",
            title: "🍰 Sobremesas",
            subtitle: "Finalize com doçura",
            items: [
                {
                    id: 14,
                    name: "Brownie com Sorvete",
                    description: "Brownie quente com sorvete de baunilha e calda de chocolate",
                    price: "R$ 16,00"
                },
                {
                    id: 15,
                    name: "Milkshake Especial",
                    description: "Sabores: chocolate, morango, baunilha ou Nutella",
                    price: "R$ 18,00"
                }
            ]
        },
        {
            id: "bebidas",
            title: "🥤 Bebidas",
            subtitle: "Para acompanhar seu lanche",
            items: [
                {
                    id: 16,
                    name: "Refrigerante Lata",
                    description: "Coca-Cola, Guaraná, Fanta, Sprite",
                    price: "R$ 6,00"
                },
                {
                    id: 17,
                    name: "Suco Natural",
                    description: "Laranja, limão, abacaxi ou morango - 500ml",
                    price: "R$ 10,00"
                },
                {
                    id: 18,
                    name: "Água Mineral",
                    description: "Com ou sem gás - 500ml",
                    price: "R$ 4,00"
                }
            ]
        },
        {
            id: "cervejas",
            title: "🍺 Cervejas",
            subtitle: "Geladas do jeito que você gosta",
            items: [
                {
                    id: 19,
                    name: "Heineken Long Neck",
                    description: "Cerveja premium holandesa - 330ml",
                    price: "R$ 12,00"
                },
                {
                    id: 20,
                    name: "Stella Artois",
                    description: "Cerveja belga lager premium - 330ml",
                    price: "R$ 13,00"
                },
                {
                    id: 21,
                    name: "Artesanal do Bixiga",
                    description: "IPA exclusiva da casa - 500ml",
                    price: "R$ 18,00"
                }
            ]
        }
    ]
};

// Dados originais para restauração
const originalMenuData = JSON.parse(JSON.stringify(menuData));

// Estado da aplicação
let isEditMode = false;
let isLoggedIn = false;

// Credenciais de login (apenas protótipo - usar autenticação real em produção)
const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "bixiga123"
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadMenuData();
    renderMenu();
    setupScrollEffect();
    checkAdminSession();
});

// Renderizar menu completo
function renderMenu() {
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';
    
    menuData.sections.forEach(section => {
        const sectionHTML = `
            <section id="${section.id}" class="menu-section">
                <div class="section-header">
                    <h2 class="section-title editable" data-field="section-${section.id}-title">${section.title}</h2>
                    <p class="section-subtitle editable" data-field="section-${section.id}-subtitle">${section.subtitle}</p>
                </div>
                
                <div class="menu-grid" id="grid-${section.id}">
                    ${section.items.map(item => createMenuCard(item, section.id)).join('')}
                </div>
                
                ${isEditMode ? `<button class="btn-add-item" onclick="addItem('${section.id}')">➕ Adicionar Item</button>` : ''}
            </section>
        `;
        container.innerHTML += sectionHTML;
    });
    
    // Atualizar campos editáveis do hero e contato
    updateEditableFields();
    
    if (isEditMode) {
        enableEditMode();
    }
}

// Criar card de item do menu
function createMenuCard(item, sectionId) {
    return `
        <div class="menu-card" data-item-id="${item.id}">
            <div class="menu-card-header">
                <h3 class="menu-card-title editable" data-field="item-${item.id}-name">${item.name}</h3>
            </div>
            <p class="menu-card-description editable" data-field="item-${item.id}-description">${item.description}</p>
            <div class="menu-card-price editable" data-field="item-${item.id}-price">${item.price}</div>
            
            ${isEditMode ? `
                <div class="card-actions">
                    <button class="card-btn" onclick="duplicateItem('${sectionId}', ${item.id})">📋 Duplicar</button>
                    <button class="card-btn" onclick="removeItem('${sectionId}', ${item.id})">🗑️ Remover</button>
                </div>
            ` : ''}
        </div>
    `;
}

// Atualizar campos editáveis
function updateEditableFields() {
    const heroTitle = document.querySelector('[data-field="heroTitle"]');
    const heroSubtitle = document.querySelector('[data-field="heroSubtitle"]');
    const heroButton = document.querySelector('[data-field="heroButton"]');
    const contactPhone = document.querySelector('[data-field="contactPhone"]');
    const contactInstagram = document.querySelector('[data-field="contactInstagram"]');
    const contactAddress = document.querySelector('[data-field="contactAddress"]');
    const footerText = document.querySelector('[data-field="footerText"]');
    
    if (heroTitle) heroTitle.textContent = menuData.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = menuData.heroSubtitle;
    if (heroButton) heroButton.textContent = menuData.heroButton;
    if (contactPhone) contactPhone.textContent = menuData.contactPhone;
    if (contactInstagram) contactInstagram.textContent = menuData.contactInstagram;
    if (contactAddress) contactAddress.textContent = menuData.contactAddress;
    if (footerText) footerText.textContent = menuData.footerText;
}

// Habilitar modo de edição
function enableEditMode() {
    isEditMode = true;
    document.body.classList.add('edit-mode');
    
    // Adicionar event listeners para edição inline
    document.querySelectorAll('.editable').forEach(element => {
        element.addEventListener('click', handleEditClick);
    });
}

// Desabilitar modo de edição
function disableEditMode() {
    isEditMode = false;
    document.body.classList.remove('edit-mode');
    
    document.querySelectorAll('.editable').forEach(element => {
        element.removeEventListener('click', handleEditClick);
    });
}

// Lidar com clique em elemento editável
function handleEditClick(event) {
    if (!isEditMode) return;
    
    const element = event.target;
    const field = element.dataset.field;
    const currentValue = element.textContent;
    
    // Verificar se já está editando
    if (element.querySelector('input') || element.querySelector('textarea')) return;
    
    // Criar input/textarea
    const isTextarea = element.classList.contains('menu-card-description') || 
                       element.classList.contains('section-subtitle');
    
    const input = document.createElement(isTextarea ? 'textarea' : 'input');
    input.value = currentValue;
    input.className = isTextarea ? 'edit-textarea' : 'edit-input';
    
    if (!isTextarea) {
        input.type = 'text';
    }
    
    // Salvar ao sair do campo
    input.addEventListener('blur', () => {
        const newValue = input.value.trim();
        if (newValue && newValue !== currentValue) {
            updateField(field, newValue);
            element.textContent = newValue;
            showToast('✅ Alteração salva');
        } else {
            element.textContent = currentValue;
        }
    });
    
    // Salvar com Enter (apenas para input)
    if (!isTextarea) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                input.blur();
            }
        });
    }
    
    // Substituir elemento por input
    element.textContent = '';
    element.appendChild(input);
    input.focus();
    input.select();
}

// Atualizar campo no menuData
function updateField(field, value) {
    // Campos do hero
    if (field === 'heroTitle') menuData.heroTitle = value;
    else if (field === 'heroSubtitle') menuData.heroSubtitle = value;
    else if (field === 'heroButton') menuData.heroButton = value;
    
    // Campos de contato
    else if (field === 'contactPhone') menuData.contactPhone = value;
    else if (field === 'contactInstagram') menuData.contactInstagram = value;
    else if (field === 'contactAddress') menuData.contactAddress = value;
    
    // Campo do footer
    else if (field === 'footerText') menuData.footerText = value;
    
    // Campos de seções
    else if (field.startsWith('section-')) {
        const parts = field.split('-');
        const sectionId = parts[1];
        const fieldType = parts[2];
        
        const section = menuData.sections.find(s => s.id === sectionId);
        if (section) {
            if (fieldType === 'title') section.title = value;
            else if (fieldType === 'subtitle') section.subtitle = value;
        }
    }
    
    // Campos de itens
    else if (field.startsWith('item-')) {
        const parts = field.split('-');
        const itemId = parseInt(parts[1]);
        const fieldType = parts[2];
        
        menuData.sections.forEach(section => {
            const item = section.items.find(i => i.id === itemId);
            if (item) {
                if (fieldType === 'name') item.name = value;
                else if (fieldType === 'description') item.description = value;
                else if (fieldType === 'price') item.price = value;
            }
        });
    }
    
    saveMenuData();
}

// Adicionar novo item
function addItem(sectionId) {
    const section = menuData.sections.find(s => s.id === sectionId);
    if (!section) return;
    
    const newId = Math.max(...menuData.sections.flatMap(s => s.items.map(i => i.id))) + 1;
    
    const newItem = {
        id: newId,
        name: "Novo Item",
        description: "Clique para editar a descrição",
        price: "R$ 0,00"
    };
    
    section.items.push(newItem);
    saveMenuData();
    renderMenu();
    showToast('✅ Item adicionado');
}

// Duplicar item
function duplicateItem(sectionId, itemId) {
    const section = menuData.sections.find(s => s.id === sectionId);
    if (!section) return;
    
    const item = section.items.find(i => i.id === itemId);
    if (!item) return;
    
    const newId = Math.max(...menuData.sections.flatMap(s => s.items.map(i => i.id))) + 1;
    
    const duplicatedItem = {
        ...item,
        id: newId,
        name: item.name + " (Cópia)"
    };
    
    section.items.push(duplicatedItem);
    saveMenuData();
    renderMenu();
    showToast('✅ Item duplicado');
}

// Remover item
function removeItem(sectionId, itemId) {
    if (!confirm('Tem certeza que deseja remover este item?')) return;
    
    const section = menuData.sections.find(s => s.id === sectionId);
    if (!section) return;
    
    section.items = section.items.filter(i => i.id !== itemId);
    saveMenuData();
    renderMenu();
    showToast('✅ Item removido');
}

// Salvar dados no localStorage
function saveMenuData() {
    localStorage.setItem('bixiga-menu-data', JSON.stringify(menuData));
    showToast('💾 Dados salvos');
}

// Carregar dados do localStorage
function loadMenuData() {
    const saved = localStorage.getItem('bixiga-menu-data');
    if (saved) {
        menuData = JSON.parse(saved);
    }
}

// Restaurar dados originais
function resetMenuData() {
    if (!confirm('Tem certeza que deseja restaurar o cardápio original? Todas as alterações serão perdidas.')) return;
    
    menuData = JSON.parse(JSON.stringify(originalMenuData));
    localStorage.removeItem('bixiga-menu-data');
    renderMenu();
    showToast('🔄 Cardápio restaurado');
}

// Exportar JSON
function exportJSON() {
    const dataStr = JSON.stringify(menuData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cardapio-bixiga.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('📤 JSON exportado');
}

// Importar JSON
function importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const imported = JSON.parse(e.target.result);
            menuData = imported;
            saveMenuData();
            renderMenu();
            showToast('📥 JSON importado com sucesso');
        } catch (error) {
            alert('Erro ao importar JSON. Verifique se o arquivo está correto.');
        }
    };
    reader.readAsText(file);
    
    // Reset input
    event.target.value = '';
}

// Baixar PDF
function downloadPDF() {
    showToast('📄 Gerando PDF...');
    
    setTimeout(() => {
        window.print();
    }, 500);
}

// Login
function showLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
}

function hideLoginModal() {
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('loginForm').reset();
}

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        isLoggedIn = true;
        sessionStorage.setItem('bixiga-admin-logged', 'true');
        
        hideLoginModal();
        showAdminBar();
        enableEditMode();
        renderMenu();
        
        showToast('✅ Login realizado com sucesso');
    } else {
        alert('Usuário ou senha incorretos');
    }
}

function logout() {
    if (!confirm('Deseja sair do modo de edição?')) return;
    
    isLoggedIn = false;
    sessionStorage.removeItem('bixiga-admin-logged');
    
    hideAdminBar();
    disableEditMode();
    renderMenu();
    
    showToast('🚪 Logout realizado');
}

function showAdminBar() {
    document.getElementById('adminBar').classList.remove('hidden');
    document.getElementById('navbar').classList.add('admin-mode');
}

function hideAdminBar() {
    document.getElementById('adminBar').classList.add('hidden');
    document.getElementById('navbar').classList.remove('admin-mode');
}

function checkAdminSession() {
    const logged = sessionStorage.getItem('bixiga-admin-logged');
    if (logged === 'true') {
        isLoggedIn = true;
        showAdminBar();
        enableEditMode();
        renderMenu();
    }
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Menu mobile
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Efeito scroll navbar
function setupScrollEffect() {
    let lastScroll = 0;
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        }
        
        lastScroll = currentScroll;
    });
}

// Fechar menu mobile ao clicar em link
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        toggleMobileMenu();
    });
});

// Fechar modal ao clicar fora
document.getElementById('loginModal').addEventListener('click', (e) => {
    if (e.target.id === 'loginModal') {
        hideLoginModal();
    }
});
