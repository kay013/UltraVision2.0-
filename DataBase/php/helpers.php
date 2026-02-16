<?php
/**
 * UltraVision API Helpers
 * Funções auxiliares para facilitar o uso das APIs
 */

class UltraVisionAPI {
    private $baseUrl = 'http://localhost/DataBase/php';
    private $timeout = 30;

    /**
     * Configurar URL base
     */
    public function setBaseUrl($url) {
        $this->baseUrl = $url;
        return $this;
    }

    /**
     * Fazer requisição HTTP
     */
    private function request($endpoint, $action, $method = 'GET', $data = null) {
        $url = "{$this->baseUrl}/{$endpoint}?action={$action}";
        
        $options = [
            'http' => [
                'method' => $method,
                'header' => 'Content-Type: application/json',
                'timeout' => $this->timeout
            ]
        ];

        if ($data) {
            $options['http']['content'] = json_encode($data);
        }

        $context = stream_context_create($options);
        $response = @file_get_contents($url, false, $context);

        if ($response === false) {
            return [
                'success' => false,
                'error' => 'Erro na conexão com a API'
            ];
        }

        return json_decode($response, true);
    }

    // ==================== USUÁRIOS ====================

    /**
     * Listar usuários
     */
    public function listUsers($limit = 50, $offset = 0) {
        return $this->request('usuarios.php', 'list');
    }

    /**
     * Obter usuário por ID
     */
    public function getUser($id) {
        $url = "{$this->baseUrl}/usuarios.php?action=get&id={$id}";
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Criar usuário
     */
    public function createUser($name, $email, $password, $phone = null, $country = null) {
        return $this->request('usuarios.php', 'create', 'POST', [
            'name' => $name,
            'email' => $email,
            'password' => $password,
            'phone' => $phone,
            'country' => $country
        ]);
    }

    /**
     * Autenticar usuário
     */
    public function authenticate($email, $password) {
        return $this->request('usuarios.php', 'authenticate', 'POST', [
            'email' => $email,
            'password' => $password
        ]);
    }

    /**
     * Atualizar usuário
     */
    public function updateUser($id, $data) {
        $url = "{$this->baseUrl}/usuarios.php?action=update&id={$id}";
        
        $options = [
            'http' => [
                'method' => 'PUT',
                'header' => 'Content-Type: application/json',
                'content' => json_encode($data)
            ]
        ];

        $context = stream_context_create($options);
        $response = @file_get_contents($url, false, $context);
        
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Obter estatísticas de usuários
     */
    public function getUserStats() {
        return $this->request('usuarios.php', 'stats');
    }

    // ==================== CONTEÚDO ====================

    /**
     * Listar conteúdo
     */
    public function listContent($limit = 50, $offset = 0, $category = null) {
        $url = "{$this->baseUrl}/conteudo.php?action=list&limit={$limit}&offset={$offset}";
        if ($category) {
            $url .= "&category={$category}";
        }
        
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Obter conteúdo por ID
     */
    public function getContent($id) {
        $url = "{$this->baseUrl}/conteudo.php?action=get&id={$id}";
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Criar conteúdo
     */
    public function createContent($userId, $title, $description, $category, $isPublished = false) {
        return $this->request('conteudo.php', 'create', 'POST', [
            'user_id' => $userId,
            'title' => $title,
            'description' => $description,
            'category' => $category,
            'is_published' => $isPublished ? 1 : 0
        ]);
    }

    /**
     * Obter conteúdo popular
     */
    public function getPopularContent($limit = 10) {
        $url = "{$this->baseUrl}/conteudo.php?action=popular&limit={$limit}";
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Incrementar visualizações
     */
    public function viewContent($id) {
        $url = "{$this->baseUrl}/conteudo.php?action=view&id={$id}";
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Adicionar like
     */
    public function likeContent($id) {
        $url = "{$this->baseUrl}/conteudo.php?action=like&id={$id}";
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Obter estatísticas de conteúdo
     */
    public function getContentStats() {
        return $this->request('conteudo.php', 'stats');
    }

    // ==================== MÍDIA ====================

    /**
     * Listar mídias
     */
    public function listMedia($limit = 50, $offset = 0, $contentId = null) {
        $url = "{$this->baseUrl}/list_midia.php?action=list&limit={$limit}&offset={$offset}";
        if ($contentId) {
            $url .= "&content_id={$contentId}";
        }
        
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Adicionar mídia
     */
    public function addMedia($contentId, $fileName, $filePath, $mediaType, $fileSize = null) {
        return $this->request('list_midia.php', 'add', 'POST', [
            'content_id' => $contentId,
            'file_name' => $fileName,
            'file_path' => $filePath,
            'media_type' => $mediaType,
            'file_size' => $fileSize
        ]);
    }

    /**
     * Obter estatísticas de mídia
     */
    public function getMediaStats() {
        return $this->request('list_midia.php', 'stats');
    }

    // ==================== INSCRIÇÕES ====================

    /**
     * Listar inscrições
     */
    public function listSubscriptions($limit = 50, $offset = 0) {
        return $this->request('inscricoes.php', 'list');
    }

    /**
     * Obter inscrição ativa do usuário
     */
    public function getActiveSubscription($userId) {
        $url = "{$this->baseUrl}/inscricoes.php?action=active&user_id={$userId}";
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Criar inscrição
     */
    public function createSubscription($userId, $planName, $price, $durationDays = 30) {
        return $this->request('inscricoes.php', 'create', 'POST', [
            'user_id' => $userId,
            'plan_name' => $planName,
            'price' => $price,
            'duration_days' => $durationDays
        ]);
    }

    /**
     * Obter planos disponíveis
     */
    public function getPlans($activeOnly = true) {
        $url = "{$this->baseUrl}/inscricoes.php?action=plans&active_only=" . ($activeOnly ? 'true' : 'false');
        $response = @file_get_contents($url);
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Cancelar inscrição
     */
    public function cancelSubscription($id) {
        $url = "{$this->baseUrl}/inscricoes.php?action=cancel&id={$id}";
        
        $options = [
            'http' => [
                'method' => 'PUT',
                'header' => 'Content-Type: application/json'
            ]
        ];

        $context = stream_context_create($options);
        $response = @file_get_contents($url, false, $context);
        
        return $response ? json_decode($response, true) : null;
    }

    /**
     * Obter receita por plano
     */
    public function getRevenue() {
        return $this->request('inscricoes.php', 'revenue');
    }

    /**
     * Obter estatísticas de inscrições
     */
    public function getSubscriptionStats() {
        return $this->request('inscricoes.php', 'stats');
    }
}

// Exemplo de uso:
/*
$api = new UltraVisionAPI();

// Criar usuário
$result = $api->createUser('João Silva', 'joao@example.com', 'senha123', '11999999999', 'Brasil');
if ($result['success']) {
    echo "Usuário criado com ID: " . $result['id'];
}

// Autenticar
$auth = $api->authenticate('joao@example.com', 'senha123');
if ($auth['success']) {
    echo "Bem-vindo, " . $auth['user']['name'];
}

// Listar conteúdo
$content = $api->listContent(10, 0, 'Tutorial');
print_r($content);

// Obter planos
$plans = $api->getPlans();
print_r($plans);
*/
?>
