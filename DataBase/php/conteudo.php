<?php
/**
 * Content Management API
 * Endpoints para gerenciar conteúdo
 */

require_once 'conexao.php';

class ContentManager {
    private $db;

    public function __construct() {
        $this->db = getDatabase();
    }

    /**
     * Listar conteúdo
     */
    public function listContent($limit = 50, $offset = 0, $category = null, $is_published = null, $user_id = null) {
        $query = "SELECT c.*, u.name as author_name FROM content c 
                  INNER JOIN users u ON c.user_id = u.id 
                  WHERE c.deleted_at IS NULL";
        
        if($category) {
            $query .= " AND c.category = :category";
        }
        
        if($is_published !== null) {
            $query .= " AND c.is_published = :is_published";
        }
        
        if($user_id) {
            $query .= " AND c.user_id = :user_id";
        }
        
        $query .= " ORDER BY c.created_at DESC LIMIT :limit OFFSET :offset";

        $this->db->prepare($query);
        
        if($category) $this->db->bind(':category', $category);
        if($is_published !== null) $this->db->bind(':is_published', $is_published, PDO::PARAM_INT);
        if($user_id) $this->db->bind(':user_id', $user_id, PDO::PARAM_INT);
        $this->db->bind(':limit', $limit, PDO::PARAM_INT);
        $this->db->bind(':offset', $offset, PDO::PARAM_INT);
        
        return $this->db->resultSet();
    }

    /**
     * Obter conteúdo por ID
     */
    public function getContentById($id) {
        $query = "SELECT c.*, u.name as author_name, u.profile_image as author_image FROM content c 
                  INNER JOIN users u ON c.user_id = u.id 
                  WHERE c.id = :id AND c.deleted_at IS NULL";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);
        
        return $this->db->single();
    }

    /**
     * Criar novo conteúdo
     */
    public function createContent($data) {
        $query = "INSERT INTO content (user_id, title, description, category, type, duration, thumbnail_url, content_url, is_published, is_premium) 
                  VALUES (:user_id, :title, :description, :category, :type, :duration, :thumbnail_url, :content_url, :is_published, :is_premium)";

        $this->db->prepare($query);
        $this->db->bind(':user_id', $data['user_id'], PDO::PARAM_INT);
        $this->db->bind(':title', $data['title']);
        $this->db->bind(':description', $data['description'] ?? null);
        $this->db->bind(':category', $data['category'] ?? null);
        $this->db->bind(':type', $data['type'] ?? null);
        $this->db->bind(':duration', $data['duration'] ?? null, PDO::PARAM_INT);
        $this->db->bind(':thumbnail_url', $data['thumbnail_url'] ?? null);
        $this->db->bind(':content_url', $data['content_url'] ?? null);
        $this->db->bind(':is_published', $data['is_published'] ?? 0, PDO::PARAM_INT);
        $this->db->bind(':is_premium', $data['is_premium'] ?? 0, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Conteúdo criado com sucesso',
                'id' => $this->db->lastInsertId()
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao criar conteúdo'
        ];
    }

    /**
     * Atualizar conteúdo
     */
    public function updateContent($id, $data) {
        $query = "UPDATE content SET ";
        $fields = [];

        if(isset($data['title'])) $fields[] = "title = :title";
        if(isset($data['description'])) $fields[] = "description = :description";
        if(isset($data['category'])) $fields[] = "category = :category";
        if(isset($data['type'])) $fields[] = "type = :type";
        if(isset($data['duration'])) $fields[] = "duration = :duration";
        if(isset($data['thumbnail_url'])) $fields[] = "thumbnail_url = :thumbnail_url";
        if(isset($data['content_url'])) $fields[] = "content_url = :content_url";
        if(isset($data['is_published'])) $fields[] = "is_published = :is_published";
        if(isset($data['is_premium'])) $fields[] = "is_premium = :is_premium";
        $fields[] = "updated_at = NOW()";

        $query .= implode(", ", $fields) . " WHERE id = :id";

        $this->db->prepare($query);
        
        if(isset($data['title'])) $this->db->bind(':title', $data['title']);
        if(isset($data['description'])) $this->db->bind(':description', $data['description']);
        if(isset($data['category'])) $this->db->bind(':category', $data['category']);
        if(isset($data['type'])) $this->db->bind(':type', $data['type']);
        if(isset($data['duration'])) $this->db->bind(':duration', $data['duration'], PDO::PARAM_INT);
        if(isset($data['thumbnail_url'])) $this->db->bind(':thumbnail_url', $data['thumbnail_url']);
        if(isset($data['content_url'])) $this->db->bind(':content_url', $data['content_url']);
        if(isset($data['is_published'])) $this->db->bind(':is_published', $data['is_published'], PDO::PARAM_INT);
        if(isset($data['is_premium'])) $this->db->bind(':is_premium', $data['is_premium'], PDO::PARAM_INT);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Conteúdo atualizado com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao atualizar conteúdo'
        ];
    }

    /**
     * Deletar conteúdo (soft delete)
     */
    public function deleteContent($id) {
        $query = "UPDATE content SET deleted_at = NOW() WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Conteúdo deletado com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao deletar conteúdo'
        ];
    }

    /**
     * Incrementar visualizações
     */
    public function incrementViews($id) {
        $query = "UPDATE content SET views = views + 1 WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        return $this->db->execute();
    }

    /**
     * Incrementar likes
     */
    public function incrementLikes($id) {
        $query = "UPDATE content SET likes = likes + 1 WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        return $this->db->execute();
    }

    /**
     * Obter conteúdo por categoria
     */
    public function getByCategory($category, $limit = 50, $offset = 0) {
        $query = "SELECT c.*, u.name as author_name FROM content c 
                  INNER JOIN users u ON c.user_id = u.id 
                  WHERE c.category = :category AND c.is_published = 1 AND c.deleted_at IS NULL 
                  ORDER BY c.created_at DESC 
                  LIMIT :limit OFFSET :offset";

        $this->db->prepare($query);
        $this->db->bind(':category', $category);
        $this->db->bind(':limit', $limit, PDO::PARAM_INT);
        $this->db->bind(':offset', $offset, PDO::PARAM_INT);
        
        return $this->db->resultSet();
    }

    /**
     * Obter conteúdo popular
     */
    public function getPopular($limit = 10) {
        $query = "SELECT c.*, u.name as author_name FROM content c 
                  INNER JOIN users u ON c.user_id = u.id 
                  WHERE c.is_published = 1 AND c.deleted_at IS NULL 
                  ORDER BY c.views DESC, c.likes DESC 
                  LIMIT :limit";

        $this->db->prepare($query);
        $this->db->bind(':limit', $limit, PDO::PARAM_INT);
        
        return $this->db->resultSet();
    }

    /**
     * Obter estatísticas de conteúdo
     */
    public function getStatistics() {
        $query = "SELECT 
                    COUNT(*) as total_content,
                    SUM(CASE WHEN is_published = 1 THEN 1 ELSE 0 END) as published_content,
                    SUM(CASE WHEN is_published = 0 THEN 1 ELSE 0 END) as draft_content,
                    SUM(CASE WHEN is_premium = 1 THEN 1 ELSE 0 END) as premium_content,
                    SUM(views) as total_views,
                    SUM(likes) as total_likes,
                    AVG(duration) as average_duration
                  FROM content 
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

$manager = new ContentManager();
$response = [];

try {
    switch($action) {
        case 'list':
            $limit = $_GET['limit'] ?? 50;
            $offset = $_GET['offset'] ?? 0;
            $category = $_GET['category'] ?? null;
            $is_published = $_GET['published'] ?? null;
            $user_id = $_GET['user_id'] ?? null;
            $response = $manager->listContent($limit, $offset, $category, $is_published, $user_id);
            break;

        case 'get':
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->getContentById($id);
            break;

        case 'create':
            if($method !== 'POST') throw new Exception('Método POST requerido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->createContent($input);
            break;

        case 'update':
            if($method !== 'PUT') throw new Exception('Método PUT requerido');
            $id = $_GET['id'] ?? $input['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->updateContent($id, $input);
            break;

        case 'delete':
            if($method !== 'DELETE') throw new Exception('Método DELETE requerido');
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->deleteContent($id);
            break;

        case 'view':
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $manager->incrementViews($id);
            $response = ['success' => true, 'message' => 'Visualização contada'];
            break;

        case 'like':
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $manager->incrementLikes($id);
            $response = ['success' => true, 'message' => 'Like adicionado'];
            break;

        case 'category':
            $category = $_GET['category'] ?? null;
            if(!$category) throw new Exception('Categoria não fornecida');
            $limit = $_GET['limit'] ?? 50;
            $offset = $_GET['offset'] ?? 0;
            $response = $manager->getByCategory($category, $limit, $offset);
            break;

        case 'popular':
            $limit = $_GET['limit'] ?? 10;
            $response = $manager->getPopular($limit);
            break;

        case 'stats':
            $response = $manager->getStatistics();
            break;

        default:
            $response = [
                'success' => false,
                'message' => 'Ação não encontrada',
                'available_actions' => ['list', 'get', 'create', 'update', 'delete', 'view', 'like', 'category', 'popular', 'stats']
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
