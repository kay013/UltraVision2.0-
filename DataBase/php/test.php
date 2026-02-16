<?php
/**
 * Test File for UltraVision APIs
 * Use este arquivo para testar todas as APIs
 */

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UltraVision API Tester</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }

        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }

        header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }

        .content {
            padding: 30px;
        }

        .api-section {
            margin-bottom: 40px;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 20px;
            background: #f9f9f9;
        }

        .api-section h2 {
            color: #667eea;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #667eea;
        }

        .api-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }

        .api-button {
            padding: 12px 20px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.3s ease;
        }

        .api-button:hover {
            background: #764ba2;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        .api-button:active {
            transform: translateY(0);
        }

        input, textarea, select {
            width: 100%;
            padding: 10px;
            margin: 8px 0;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-family: 'Courier New', monospace;
            font-size: 13px;
        }

        .response {
            background: #f0f0f0;
            border-left: 4px solid #667eea;
            padding: 15px;
            margin-top: 15px;
            border-radius: 5px;
            max-height: 400px;
            overflow-y: auto;
        }

        .response pre {
            margin: 0;
            white-space: pre-wrap;
            word-wrap: break-word;
            font-size: 12px;
        }

        .success {
            border-left-color: #28a745;
            background: #d4edda;
        }

        .error {
            border-left-color: #dc3545;
            background: #f8d7da;
        }

        .info {
            border-left-color: #17a2b8;
            background: #d1ecf1;
        }

        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            flex-wrap: wrap;
        }

        .tab {
            padding: 10px 20px;
            background: #e9ecef;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }

        .tab.active {
            background: #667eea;
            color: white;
        }

        .tab-content {
            display: none;
        }

        .tab-content.active {
            display: block;
        }

        .form-group {
            margin-bottom: 15px;
        }

        label {
            display: block;
            margin-bottom: 5px;
            font-weight: 600;
            color: #333;
        }

        hr {
            margin: 30px 0;
            border: none;
            border-top: 1px solid #ddd;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>🎬 UltraVision API Tester</h1>
            <p>Teste e gerencie todas as APIs da plataforma</p>
        </header>

        <div class="content">
            <div class="tabs">
                <button class="tab active" onclick="switchTab(event, 'usuarios')">👥 Usuários</button>
                <button class="tab" onclick="switchTab(event, 'conteudo')">📺 Conteúdo</button>
                <button class="tab" onclick="switchTab(event, 'midia')">🎥 Mídia</button>
                <button class="tab" onclick="switchTab(event, 'inscricoes')">💳 Inscrições</button>
                <button class="tab" onclick="switchTab(event, 'docs')">📚 Documentação</button>
            </div>

            <!-- USUÁRIOS -->
            <div id="usuarios" class="tab-content active">
                <div class="api-section">
                    <h2>API de Usuários</h2>
                    
                    <div class="form-group">
                        <label>Criar Novo Usuário</label>
                        <input type="text" id="user_name" placeholder="Nome">
                        <input type="email" id="user_email" placeholder="Email">
                        <input type="password" id="user_password" placeholder="Senha">
                        <input type="text" id="user_phone" placeholder="Telefone (opcional)">
                        <button class="api-button" onclick="createUser()">Criar Usuário</button>
                    </div>

                    <div class="api-grid">
                        <button class="api-button" onclick="listUsers()">📋 Listar Usuários</button>
                        <button class="api-button" onclick="getUserById()">🔍 Obter Usuário</button>
                        <button class="api-button" onclick="authenticateUser()">🔐 Autenticar</button>
                        <button class="api-button" onclick="getUserStats()">📊 Estatísticas</button>
                    </div>

                    <div id="usuarios-response" class="response" style="display: none;">
                        <pre id="usuarios-result"></pre>
                    </div>
                </div>
            </div>

            <!-- CONTEÚDO -->
            <div id="conteudo" class="tab-content">
                <div class="api-section">
                    <h2>API de Conteúdo</h2>
                    
                    <div class="form-group">
                        <label>Criar Novo Conteúdo</label>
                        <input type="number" id="content_user_id" placeholder="ID do Usuário" required>
                        <input type="text" id="content_title" placeholder="Título">
                        <textarea id="content_description" placeholder="Descrição" rows="3"></textarea>
                        <input type="text" id="content_category" placeholder="Categoria (Tutorial, Music, etc)">
                        <button class="api-button" onclick="createContent()">Criar Conteúdo</button>
                    </div>

                    <div class="api-grid">
                        <button class="api-button" onclick="listContent()">📋 Listar Conteúdo</button>
                        <button class="api-button" onclick="getContentPopular()">⭐ Popular</button>
                        <button class="api-button" onclick="getContentStats()">📊 Estatísticas</button>
                    </div>

                    <div id="conteudo-response" class="response" style="display: none;">
                        <pre id="conteudo-result"></pre>
                    </div>
                </div>
            </div>

            <!-- MÍDIA -->
            <div id="midia" class="tab-content">
                <div class="api-section">
                    <h2>API de Mídia</h2>
                    
                    <div class="form-group">
                        <label>Adicionar Mídia</label>
                        <input type="number" id="media_content_id" placeholder="ID do Conteúdo" required>
                        <input type="text" id="media_file_name" placeholder="Nome do Arquivo">
                        <input type="text" id="media_file_path" placeholder="Caminho do Arquivo">
                        <select id="media_type">
                            <option value="">Selecionar Tipo</option>
                            <option value="image">Imagem</option>
                            <option value="video">Vídeo</option>
                        </select>
                        <button class="api-button" onclick="addMedia()">Adicionar Mídia</button>
                    </div>

                    <div class="api-grid">
                        <button class="api-button" onclick="listMedia()">📋 Listar Mídias</button>
                        <button class="api-button" onclick="getMediaStats()">📊 Estatísticas</button>
                        <button class="api-button" onclick="getMediaByType()">📊 Por Tipo</button>
                    </div>

                    <div id="midia-response" class="response" style="display: none;">
                        <pre id="midia-result"></pre>
                    </div>
                </div>
            </div>

            <!-- INSCRIÇÕES -->
            <div id="inscricoes" class="tab-content">
                <div class="api-section">
                    <h2>API de Inscrições</h2>
                    
                    <div class="form-group">
                        <label>Criar Nova Inscrição</label>
                        <input type="number" id="sub_user_id" placeholder="ID do Usuário" required>
                        <select id="sub_plan">
                            <option value="">Selecionar Plano</option>
                            <option value="free">Free</option>
                            <option value="pro">Pro</option>
                            <option value="premium">Premium</option>
                        </select>
                        <input type="number" id="sub_price" placeholder="Preço" step="0.01">
                        <button class="api-button" onclick="createSubscription()">Criar Inscrição</button>
                    </div>

                    <div class="api-grid">
                        <button class="api-button" onclick="listSubscriptions()">📋 Listar Inscrições</button>
                        <button class="api-button" onclick="getPlans()">💰 Listar Planos</button>
                        <button class="api-button" onclick="getSubscriptionStats()">📊 Estatísticas</button>
                        <button class="api-button" onclick="getRevenue()">💵 Receita</button>
                    </div>

                    <div id="inscricoes-response" class="response" style="display: none;">
                        <pre id="inscricoes-result"></pre>
                    </div>
                </div>
            </div>

            <!-- DOCUMENTAÇÃO -->
            <div id="docs" class="tab-content">
                <div class="api-section">
                    <h2>📚 Documentação Rápida</h2>
                    
                    <h3>Base URLs</h3>
                    <p><code>/DataBase/php/usuarios.php</code></p>
                    <p><code>/DataBase/php/conteudo.php</code></p>
                    <p><code>/DataBase/php/list_midia.php</code></p>
                    <p><code>/DataBase/php/inscricoes.php</code></p>

                    <hr>

                    <h3>Parâmetros Comuns</h3>
                    <ul>
                        <li><strong>action</strong> - Ação a executar (list, get, create, update, delete)</li>
                        <li><strong>limit</strong> - Número de resultados (padrão: 50)</li>
                        <li><strong>offset</strong> - Deslocamento de resultados (padrão: 0)</li>
                        <li><strong>id</strong> - ID do recurso</li>
                    </ul>

                    <hr>

                    <h3>Códigos de Resposta HTTP</h3>
                    <ul>
                        <li><strong>200</strong> - Sucesso</li>
                        <li><strong>400</strong> - Erro na requisição</li>
                        <li><strong>404</strong> - Recurso não encontrado</li>
                        <li><strong>500</strong> - Erro no servidor</li>
                    </ul>

                    <hr>

                    <h3>Exemplo de Resposta Sucesso</h3>
                    <div class="response success">
                        <pre>{
  "success": true,
  "message": "Operação realizada com sucesso",
  "id": 1,
  "data": { ... }
}</pre>
                    </div>

                    <h3>Exemplo de Resposta Erro</h3>
                    <div class="response error">
                        <pre>{
  "success": false,
  "error": "Descrição do erro",
  "message": "Mensagem de erro amigável"
}</pre>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Função auxiliar para fazer requisições
        async function apiCall(endpoint, action, method = 'GET', body = null) {
            try {
                const url = `/DataBase/php/${endpoint}?action=${action}`;
                const options = {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                };

                if (body) {
                    options.body = JSON.stringify(body);
                }

                const response = await fetch(url, options);
                const data = await response.json();

                return data;
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        }

        // Mostrar resposta no console
        function showResponse(tabId, result) {
            const responseDiv = document.getElementById(`${tabId}-response`);
            const resultElement = document.getElementById(`${tabId}-result`);
            
            resultElement.textContent = JSON.stringify(result, null, 2);
            responseDiv.style.display = 'block';
            
            if (result.success) {
                responseDiv.classList.remove('error');
                responseDiv.classList.add('success');
            } else {
                responseDiv.classList.remove('success');
                responseDiv.classList.add('error');
            }
        }

        // Trocar de aba
        function switchTab(event, tabName) {
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.querySelectorAll('.tab').forEach(btn => {
                btn.classList.remove('active');
            });

            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
        }

        // USUÁRIOS
        async function createUser() {
            const result = await apiCall('usuarios.php', 'create', 'POST', {
                name: document.getElementById('user_name').value,
                email: document.getElementById('user_email').value,
                password: document.getElementById('user_password').value,
                phone: document.getElementById('user_phone').value || null
            });
            showResponse('usuarios', result);
        }

        async function listUsers() {
            const result = await apiCall('usuarios.php', 'list');
            showResponse('usuarios', result);
        }

        async function getUserById() {
            const id = prompt('Digite o ID do usuário:');
            if (id) {
                const result = await fetch(`/DataBase/php/usuarios.php?action=get&id=${id}`).then(r => r.json());
                showResponse('usuarios', result);
            }
        }

        async function authenticateUser() {
            const email = prompt('Email:');
            const password = prompt('Senha:');
            if (email && password) {
                const result = await apiCall('usuarios.php', 'authenticate', 'POST', {
                    email: email,
                    password: password
                });
                showResponse('usuarios', result);
            }
        }

        async function getUserStats() {
            const result = await apiCall('usuarios.php', 'stats');
            showResponse('usuarios', result);
        }

        // CONTEÚDO
        async function createContent() {
            const result = await apiCall('conteudo.php', 'create', 'POST', {
                user_id: parseInt(document.getElementById('content_user_id').value),
                title: document.getElementById('content_title').value,
                description: document.getElementById('content_description').value,
                category: document.getElementById('content_category').value,
                is_published: true
            });
            showResponse('conteudo', result);
        }

        async function listContent() {
            const result = await apiCall('conteudo.php', 'list');
            showResponse('conteudo', result);
        }

        async function getContentPopular() {
            const result = await apiCall('conteudo.php', 'popular');
            showResponse('conteudo', result);
        }

        async function getContentStats() {
            const result = await apiCall('conteudo.php', 'stats');
            showResponse('conteudo', result);
        }

        // MÍDIA
        async function addMedia() {
            const result = await apiCall('list_midia.php', 'add', 'POST', {
                content_id: parseInt(document.getElementById('media_content_id').value),
                file_name: document.getElementById('media_file_name').value,
                file_path: document.getElementById('media_file_path').value,
                media_type: document.getElementById('media_type').value
            });
            showResponse('midia', result);
        }

        async function listMedia() {
            const result = await apiCall('list_midia.php', 'list');
            showResponse('midia', result);
        }

        async function getMediaStats() {
            const result = await apiCall('list_midia.php', 'stats');
            showResponse('midia', result);
        }

        async function getMediaByType() {
            const result = await apiCall('list_midia.php', 'count_by_type');
            showResponse('midia', result);
        }

        // INSCRIÇÕES
        async function createSubscription() {
            const result = await apiCall('inscricoes.php', 'create', 'POST', {
                user_id: parseInt(document.getElementById('sub_user_id').value),
                plan_name: document.getElementById('sub_plan').value,
                price: parseFloat(document.getElementById('sub_price').value),
                duration_days: 30
            });
            showResponse('inscricoes', result);
        }

        async function listSubscriptions() {
            const result = await apiCall('inscricoes.php', 'list');
            showResponse('inscricoes', result);
        }

        async function getPlans() {
            const result = await apiCall('inscricoes.php', 'plans');
            showResponse('inscricoes', result);
        }

        async function getSubscriptionStats() {
            const result = await apiCall('inscricoes.php', 'stats');
            showResponse('inscricoes', result);
        }

        async function getRevenue() {
            const result = await apiCall('inscricoes.php', 'revenue');
            showResponse('inscricoes', result);
        }
    </script>
</body>
</html>
