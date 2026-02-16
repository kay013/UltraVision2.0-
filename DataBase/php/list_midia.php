<?php
/**
 * Media Management API
 * Endpoints para gerenciar mídia (imagens e vídeos)
 */

require_once 'conexao.php';

class MediaManager {
    private $db;

    public function __construct() {
        $this->db = getDatabase();
    }

    /**
     * Listar todas as mídias
     */
    public function listMedia($limit = 50, $offset = 0, $content_id = null) {
        $query = "SELECT m.*, c.title as content_title FROM media m 
                  INNER JOIN content c ON m.content_id = c.id";
        
        if($content_id) {
            $query .= " WHERE m.content_id = :content_id";
        }
        
        $query .= " ORDER BY m.created_at DESC LIMIT :limit OFFSET :offset";

        $this->db->prepare($query);
        if($content_id) {
            $this->db->bind(':content_id', $content_id, PDO::PARAM_INT);
        }
        $this->db->bind(':limit', $limit, PDO::PARAM_INT);
        $this->db->bind(':offset', $offset, PDO::PARAM_INT);
        
        return $this->db->resultSet();
    }

    /**
     * Obter mídia por ID
     */
    public function getMediaById($id) {
        $query = "SELECT m.*, c.title as content_title FROM media m 
                  INNER JOIN content c ON m.content_id = c.id 
                  WHERE m.id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);
        
        return $this->db->single();
    }

    /**
     * Adicionar nova mídia
     */
    public function addMedia($data) {
        $query = "INSERT INTO media (content_id, file_name, file_path, file_type, file_size, media_type, duration, width, height) 
                  VALUES (:content_id, :file_name, :file_path, :file_type, :file_size, :media_type, :duration, :width, :height)";

        $this->db->prepare($query);
        $this->db->bind(':content_id', $data['content_id'], PDO::PARAM_INT);
        $this->db->bind(':file_name', $data['file_name']);
        $this->db->bind(':file_path', $data['file_path']);
        $this->db->bind(':file_type', $data['file_type'] ?? null);
        $this->db->bind(':file_size', $data['file_size'] ?? 0, PDO::PARAM_INT);
        $this->db->bind(':media_type', $data['media_type']);
        $this->db->bind(':duration', $data['duration'] ?? null, PDO::PARAM_INT);
        $this->db->bind(':width', $data['width'] ?? null, PDO::PARAM_INT);
        $this->db->bind(':height', $data['height'] ?? null, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Mídia adicionada com sucesso',
                'id' => $this->db->lastInsertId()
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao adicionar mídia'
        ];
    }

    /**
     * Atualizar mídia
     */
    public function updateMedia($id, $data) {
        $query = "UPDATE media SET ";
        $fields = [];

        if(isset($data['file_name'])) $fields[] = "file_name = :file_name";
        if(isset($data['file_path'])) $fields[] = "file_path = :file_path";
        if(isset($data['file_type'])) $fields[] = "file_type = :file_type";
        if(isset($data['file_size'])) $fields[] = "file_size = :file_size";
        if(isset($data['duration'])) $fields[] = "duration = :duration";
        if(isset($data['width'])) $fields[] = "width = :width";
        if(isset($data['height'])) $fields[] = "height = :height";

        $query .= implode(", ", $fields) . " WHERE id = :id";

        $this->db->prepare($query);
        
        if(isset($data['file_name'])) $this->db->bind(':file_name', $data['file_name']);
        if(isset($data['file_path'])) $this->db->bind(':file_path', $data['file_path']);
        if(isset($data['file_type'])) $this->db->bind(':file_type', $data['file_type']);
        if(isset($data['file_size'])) $this->db->bind(':file_size', $data['file_size'], PDO::PARAM_INT);
        if(isset($data['duration'])) $this->db->bind(':duration', $data['duration'], PDO::PARAM_INT);
        if(isset($data['width'])) $this->db->bind(':width', $data['width'], PDO::PARAM_INT);
        if(isset($data['height'])) $this->db->bind(':height', $data['height'], PDO::PARAM_INT);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Mídia atualizada com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao atualizar mídia'
        ];
    }

    /**
     * Deletar mídia
     */
    public function deleteMedia($id) {
        $query = "DELETE FROM media WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            return [
                'success' => true,
                'message' => 'Mídia deletada com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao deletar mídia'
        ];
    }

    /**
     * Contar mídias por tipo
     */
    public function countByType() {
        $query = "SELECT media_type, COUNT(*) as total FROM media GROUP BY media_type";

        $this->db->prepare($query);
        return $this->db->resultSet();
    }

    /**
     * Obter estatísticas de mídia
     */
    public function getStatistics() {
        $query = "SELECT 
                    COUNT(*) as total_media,
                    SUM(CASE WHEN media_type = 'image' THEN 1 ELSE 0 END) as total_images,
                    SUM(CASE WHEN media_type = 'video' THEN 1 ELSE 0 END) as total_videos,
                    ROUND(SUM(file_size) / 1024 / 1024, 2) as total_size_mb,
                    AVG(file_size) as average_file_size
                  FROM media";

        $this->db->prepare($query);
        return $this->db->single();
    }
}

// API Endpoints
$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

// Parse JSON input
$input = json_decode(file_get_contents('php://input'), true);

$manager = new MediaManager();
$response = [];

try {
    switch($action) {
        case 'list':
            $limit = $_GET['limit'] ?? 50;
            $offset = $_GET['offset'] ?? 0;
            $content_id = $_GET['content_id'] ?? null;
            $response = $manager->listMedia($limit, $offset, $content_id);
            break;

        case 'get':
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->getMediaById($id);
            break;

        case 'add':
            if($method !== 'POST') throw new Exception('Método POST requerido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->addMedia($input);
            break;

        case 'update':
            if($method !== 'PUT') throw new Exception('Método PUT requerido');
            $id = $_GET['id'] ?? $input['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->updateMedia($id, $input);
            break;

        case 'delete':
            if($method !== 'DELETE') throw new Exception('Método DELETE requerido');
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->deleteMedia($id);
            break;

        case 'stats':
            $response = $manager->getStatistics();
            break;

        case 'count_by_type':
            $response = $manager->countByType();
            break;

        default:
            $response = [
                'success' => false,
                'message' => 'Ação não encontrada',
                'available_actions' => ['list', 'get', 'add', 'update', 'delete', 'stats', 'count_by_type']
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
