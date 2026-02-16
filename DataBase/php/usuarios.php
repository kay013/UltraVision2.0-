<?php
/**
 * Users Management API
 * Endpoints para gerenciar usuários
 */

require_once 'conexao.php';

class UserManager {
    private $db;

    public function __construct() {
        $this->db = getDatabase();
    }

    /**
     * Listar todos os usuários
     */
    public function listUsers($limit = 50, $offset = 0) {
        $query = "SELECT id, name, email, phone, subscription_plan, is_admin, is_active, created_at 
                  FROM users 
                  WHERE deleted_at IS NULL 
                  ORDER BY created_at DESC 
                  LIMIT :limit OFFSET :offset";

        $this->db->prepare($query);
        $this->db->bind(':limit', $limit, PDO::PARAM_INT);
        $this->db->bind(':offset', $offset, PDO::PARAM_INT);
        
        return $this->db->resultSet();
    }

    /**
     * Obter usuário por ID
     */
    public function getUserById($id) {
        $query = "SELECT id, name, email, phone, profile_image, bio, country, subscription_plan, is_admin, is_active, created_at, updated_at 
                  FROM users 
                  WHERE id = :id AND deleted_at IS NULL";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);
        
        return $this->db->single();
    }

    /**
     * Obter usuário por email
     */
    public function getUserByEmail($email) {
        $query = "SELECT * FROM users WHERE email = :email AND deleted_at IS NULL";

        $this->db->prepare($query);
        $this->db->bind(':email', $email);
        
        return $this->db->single();
    }

    /**
     * Criar novo usuário
     */
    public function createUser($data) {
        // Verificar se email já existe
        if($this->getUserByEmail($data['email'])) {
            return [
                'success' => false,
                'message' => 'Email já cadastrado'
            ];
        }

        $query = "INSERT INTO users (name, email, password, phone, country, bio, subscription_plan) 
                  VALUES (:name, :email, :password, :phone, :country, :bio, :subscription_plan)";

        $this->db->prepare($query);
        $this->db->bind(':name', $data['name']);
        $this->db->bind(':email', $data['email']);
        $this->db->bind(':password', password_hash($data['password'], PASSWORD_BCRYPT));
        $this->db->bind(':phone', $data['phone'] ?? null);
        $this->db->bind(':country', $data['country'] ?? null);
        $this->db->bind(':bio', $data['bio'] ?? null);
        $this->db->bind(':subscription_plan', $data['subscription_plan'] ?? 'free');

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Usuário criado com sucesso',
                'id' => $this->db->lastInsertId()
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao criar usuário'
        ];
    }

    /**
     * Atualizar usuário
     */
    public function updateUser($id, $data) {
        $query = "UPDATE users SET ";
        $fields = [];

        if(isset($data['name'])) $fields[] = "name = :name";
        if(isset($data['phone'])) $fields[] = "phone = :phone";
        if(isset($data['profile_image'])) $fields[] = "profile_image = :profile_image";
        if(isset($data['bio'])) $fields[] = "bio = :bio";
        if(isset($data['country'])) $fields[] = "country = :country";
        if(isset($data['subscription_plan'])) $fields[] = "subscription_plan = :subscription_plan";
        if(isset($data['password'])) $fields[] = "password = :password";
        $fields[] = "updated_at = NOW()";

        $query .= implode(", ", $fields) . " WHERE id = :id";

        $this->db->prepare($query);
        
        if(isset($data['name'])) $this->db->bind(':name', $data['name']);
        if(isset($data['phone'])) $this->db->bind(':phone', $data['phone']);
        if(isset($data['profile_image'])) $this->db->bind(':profile_image', $data['profile_image']);
        if(isset($data['bio'])) $this->db->bind(':bio', $data['bio']);
        if(isset($data['country'])) $this->db->bind(':country', $data['country']);
        if(isset($data['subscription_plan'])) $this->db->bind(':subscription_plan', $data['subscription_plan']);
        if(isset($data['password'])) $this->db->bind(':password', password_hash($data['password'], PASSWORD_BCRYPT));
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Usuário atualizado com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao atualizar usuário'
        ];
    }

    /**
     * Deletar usuário (soft delete)
     */
    public function deleteUser($id) {
        $query = "UPDATE users SET deleted_at = NOW() WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Usuário deletado com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao deletar usuário'
        ];
    }

    /**
     * Verificar senha
     */
    public function verifyPassword($id, $password) {
        $user = $this->getUserById($id);
        if(!$user) return false;
        
        return password_verify($password, $user['password']);
    }

    /**
     * Autenticar usuário
     */
    public function authenticate($email, $password) {
        $user = $this->getUserByEmail($email);
        
        if(!$user) {
            return [
                'success' => false,
                'message' => 'Usuário não encontrado'
            ];
        }

        if(!password_verify($password, $user['password'])) {
            return [
                'success' => false,
                'message' => 'Senha incorreta'
            ];
        }

        // Não retornar password no response
        unset($user['password']);
        
        return [
            'success' => true,
            'message' => 'Autenticado com sucesso',
            'user' => $user
        ];
    }

    /**
     * Obter estatísticas de usuários
     */
    public function getStatistics() {
        $query = "SELECT 
                    COUNT(*) as total_users,
                    SUM(CASE WHEN subscription_plan = 'free' THEN 1 ELSE 0 END) as free_plan,
                    SUM(CASE WHEN subscription_plan = 'pro' THEN 1 ELSE 0 END) as pro_plan,
                    SUM(CASE WHEN subscription_plan = 'premium' THEN 1 ELSE 0 END) as premium_plan,
                    SUM(CASE WHEN is_admin = 1 THEN 1 ELSE 0 END) as total_admins
                  FROM users 
                  WHERE deleted_at IS NULL";

        $this->db->prepare($query);
        return $this->db->single();
    }
}

// API Endpoints
$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

// Parse JSON input
$input = json_decode(file_get_contents('php://input'), true);

$manager = new UserManager();
$response = [];

try {
    switch($action) {
        case 'list':
            $limit = $_GET['limit'] ?? 50;
            $offset = $_GET['offset'] ?? 0;
            $response = $manager->listUsers($limit, $offset);
            break;

        case 'get':
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->getUserById($id);
            break;

        case 'create':
            if($method !== 'POST') throw new Exception('Método POST requerido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->createUser($input);
            break;

        case 'update':
            if($method !== 'PUT') throw new Exception('Método PUT requerido');
            $id = $_GET['id'] ?? $input['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->updateUser($id, $input);
            break;

        case 'delete':
            if($method !== 'DELETE') throw new Exception('Método DELETE requerido');
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->deleteUser($id);
            break;

        case 'authenticate':
            if($method !== 'POST') throw new Exception('Método POST requerido');
            if(!$input || !isset($input['email']) || !isset($input['password'])) {
                throw new Exception('Email e senha requeridos');
            }
            $response = $manager->authenticate($input['email'], $input['password']);
            break;

        case 'stats':
            $response = $manager->getStatistics();
            break;

        default:
            $response = [
                'success' => false,
                'message' => 'Ação não encontrada',
                'available_actions' => ['list', 'get', 'create', 'update', 'delete', 'authenticate', 'stats']
            ];
    }
} catch(Exception $e) {
    http_response_code(400);
    $response = [
        'success' => false,
        'error' => $e->getMessage()
    ];
}

echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
?>
