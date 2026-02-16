<?php
/**
 * Subscriptions Management API
 * Endpoints para gerenciar inscrições e planos
 */

require_once 'conexao.php';

class SubscriptionManager {
    private $db;

    public function __construct() {
        $this->db = getDatabase();
    }

    /**
     * Listar inscrições
     */
    public function listSubscriptions($limit = 50, $offset = 0, $user_id = null, $status = null) {
        $query = "SELECT s.*, u.name as user_name, u.email FROM subscriptions s 
                  INNER JOIN users u ON s.user_id = u.id";
        
        $conditions = [];
        if($user_id) {
            $conditions[] = " s.user_id = :user_id";
        }
        
        if($status) {
            $conditions[] = " s.status = :status";
        }
        
        if(!empty($conditions)) {
            $query .= " WHERE" . implode(" AND", $conditions);
        }
        
        $query .= " ORDER BY s.created_at DESC LIMIT :limit OFFSET :offset";

        $this->db->prepare($query);
        
        if($user_id) $this->db->bind(':user_id', $user_id, PDO::PARAM_INT);
        if($status) $this->db->bind(':status', $status);
        $this->db->bind(':limit', $limit, PDO::PARAM_INT);
        $this->db->bind(':offset', $offset, PDO::PARAM_INT);
        
        return $this->db->resultSet();
    }

    /**
     * Obter inscrição por ID
     */
    public function getSubscriptionById($id) {
        $query = "SELECT s.*, u.name as user_name, u.email FROM subscriptions s 
                  INNER JOIN users u ON s.user_id = u.id 
                  WHERE s.id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);
        
        return $this->db->single();
    }

    /**
     * Obter inscrição ativa do usuário
     */
    public function getActiveSubscription($user_id) {
        $query = "SELECT * FROM subscriptions 
                  WHERE user_id = :user_id AND status = 'active' AND (end_date IS NULL OR end_date > NOW()) 
                  ORDER BY created_at DESC LIMIT 1";

        $this->db->prepare($query);
        $this->db->bind(':user_id', $user_id, PDO::PARAM_INT);
        
        return $this->db->single();
    }

    /**
     * Criar nova inscrição
     */
    public function createSubscription($data) {
        // Validar dados
        if(!isset($data['user_id']) || !isset($data['plan_name']) || !isset($data['price'])) {
            return [
                'success' => false,
                'message' => 'Dados incompletos'
            ];
        }

        $query = "INSERT INTO subscriptions (user_id, plan_name, price, duration_days, start_date, end_date, status, payment_method, transaction_id, auto_renewal) 
                  VALUES (:user_id, :plan_name, :price, :duration_days, :start_date, :end_date, :status, :payment_method, :transaction_id, :auto_renewal)";

        $this->db->prepare($query);
        $this->db->bind(':user_id', $data['user_id'], PDO::PARAM_INT);
        $this->db->bind(':plan_name', $data['plan_name']);
        $this->db->bind(':price', $data['price']);
        $this->db->bind(':duration_days', $data['duration_days'] ?? 30, PDO::PARAM_INT);
        $this->db->bind(':start_date', $data['start_date'] ?? date('Y-m-d H:i:s'));
        $this->db->bind(':end_date', $data['end_date'] ?? date('Y-m-d H:i:s', strtotime('+' . ($data['duration_days'] ?? 30) . ' days')));
        $this->db->bind(':status', $data['status'] ?? 'active');
        $this->db->bind(':payment_method', $data['payment_method'] ?? null);
        $this->db->bind(':transaction_id', $data['transaction_id'] ?? null);
        $this->db->bind(':auto_renewal', $data['auto_renewal'] ?? 1, PDO::PARAM_INT);

        if($this->db->execute()) {
            // Atualizar plano do usuário
            $this->updateUserPlan($data['user_id'], $data['plan_name']);
            
            return [
                'success' => true,
                'message' => 'Inscrição criada com sucesso',
                'id' => $this->db->lastInsertId()
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao criar inscrição'
        ];
    }

    /**
     * Atualizar inscrição
     */
    public function updateSubscription($id, $data) {
        $query = "UPDATE subscriptions SET ";
        $fields = [];

        if(isset($data['plan_name'])) $fields[] = "plan_name = :plan_name";
        if(isset($data['price'])) $fields[] = "price = :price";
        if(isset($data['status'])) $fields[] = "status = :status";
        if(isset($data['end_date'])) $fields[] = "end_date = :end_date";
        if(isset($data['auto_renewal'])) $fields[] = "auto_renewal = :auto_renewal";
        $fields[] = "updated_at = NOW()";

        $query .= implode(", ", $fields) . " WHERE id = :id";

        $this->db->prepare($query);
        
        if(isset($data['plan_name'])) $this->db->bind(':plan_name', $data['plan_name']);
        if(isset($data['price'])) $this->db->bind(':price', $data['price']);
        if(isset($data['status'])) $this->db->bind(':status', $data['status']);
        if(isset($data['end_date'])) $this->db->bind(':end_date', $data['end_date']);
        if(isset($data['auto_renewal'])) $this->db->bind(':auto_renewal', $data['auto_renewal'], PDO::PARAM_INT);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            // Atualizar plano do usuário se necessário
            if(isset($data['plan_name'])) {
                $subscription = $this->getSubscriptionById($id);
                $this->updateUserPlan($subscription['user_id'], $data['plan_name']);
            }

            return [
                'success' => true,
                'message' => 'Inscrição atualizada com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao atualizar inscrição'
        ];
    }

    /**
     * Deletar inscrição
     */
    public function deleteSubscription($id) {
        $subscription = $this->getSubscriptionById($id);
        
        $query = "DELETE FROM subscriptions WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            // Atualizar plano do usuário para free
            $this->updateUserPlan($subscription['user_id'], 'free');
            
            return [
                'success' => true,
                'message' => 'Inscrição deletada com sucesso'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao deletar inscrição'
        ];
    }

    /**
     * Cancelar inscrição
     */
    public function cancelSubscription($id) {
        $query = "UPDATE subscriptions SET status = 'cancelled', end_date = NOW() WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        if($this->db->execute()) {
            $subscription = $this->getSubscriptionById($id);
            $this->updateUserPlan($subscription['user_id'], 'free');
            
            return [
                'success' => true,
                'message' => 'Inscrição cancelada'
            ];
        }
        
        return [
            'success' => false,
            'message' => 'Erro ao cancelar inscrição'
        ];
    }

    /**
     * Renovar inscrição
     */
    public function renewSubscription($id, $duration_days = 30) {
        $query = "UPDATE subscriptions SET 
                  status = 'active',
                  start_date = NOW(),
                  end_date = DATE_ADD(NOW(), INTERVAL :duration_days DAY),
                  updated_at = NOW()
                  WHERE id = :id";

        $this->db->prepare($query);
        $this->db->bind(':duration_days', $duration_days, PDO::PARAM_INT);
        $this->db->bind(':id', $id, PDO::PARAM_INT);

        return $this->db->execute() ? 
            ['success' => true, 'message' => 'Inscrição renovada com sucesso'] :
            ['success' => false, 'message' => 'Erro ao renovar inscrição'];
    }

    /**
     * Atualizar plano do usuário
     */
    private function updateUserPlan($user_id, $plan_name) {
        $query = "UPDATE users SET subscription_plan = :plan_name WHERE id = :user_id";

        $this->db->prepare($query);
        $this->db->bind(':plan_name', $plan_name);
        $this->db->bind(':user_id', $user_id, PDO::PARAM_INT);

        return $this->db->execute();
    }

    /**
     * Obter planos disponíveis
     */
    public function getPlans($active_only = true) {
        $query = "SELECT * FROM plans";
        
        if($active_only) {
            $query .= " WHERE is_active = 1";
        }
        
        $query .= " ORDER BY price ASC";

        $this->db->prepare($query);
        return $this->db->resultSet();
    }

    /**
     * Obter receita por plano
     */
    public function getRevenueByPlan() {
        $query = "SELECT plan_name, COUNT(*) as subscriptions, SUM(price) as total_revenue 
                  FROM subscriptions 
                  WHERE status != 'cancelled' 
                  GROUP BY plan_name 
                  ORDER BY total_revenue DESC";

        $this->db->prepare($query);
        return $this->db->resultSet();
    }

    /**
     * Obter estatísticas de inscrições
     */
    public function getStatistics() {
        $query = "SELECT 
                    COUNT(*) as total_subscriptions,
                    SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_subscriptions,
                    SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_subscriptions,
                    SUM(CASE WHEN status = 'expired' THEN 1 ELSE 0 END) as expired_subscriptions,
                    SUM(price) as total_revenue,
                    ROUND(AVG(price), 2) as average_price
                  FROM subscriptions";

        $this->db->prepare($query);
        return $this->db->single();
    }
}

// API Endpoints
$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

// Parse JSON input
$input = json_decode(file_get_contents('php://input'), true);

$manager = new SubscriptionManager();
$response = [];

try {
    switch($action) {
        case 'list':
            $limit = $_GET['limit'] ?? 50;
            $offset = $_GET['offset'] ?? 0;
            $user_id = $_GET['user_id'] ?? null;
            $status = $_GET['status'] ?? null;
            $response = $manager->listSubscriptions($limit, $offset, $user_id, $status);
            break;

        case 'get':
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->getSubscriptionById($id);
            break;

        case 'active':
            $user_id = $_GET['user_id'] ?? null;
            if(!$user_id) throw new Exception('User ID não fornecido');
            $response = $manager->getActiveSubscription($user_id);
            break;

        case 'create':
            if($method !== 'POST') throw new Exception('Método POST requerido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->createSubscription($input);
            break;

        case 'update':
            if($method !== 'PUT') throw new Exception('Método PUT requerido');
            $id = $_GET['id'] ?? $input['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            if(!$input) throw new Exception('Dados não fornecidos');
            $response = $manager->updateSubscription($id, $input);
            break;

        case 'delete':
            if($method !== 'DELETE') throw new Exception('Método DELETE requerido');
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->deleteSubscription($id);
            break;

        case 'cancel':
            if($method !== 'PUT') throw new Exception('Método PUT requerido');
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $response = $manager->cancelSubscription($id);
            break;

        case 'renew':
            if($method !== 'PUT') throw new Exception('Método PUT requerido');
            $id = $_GET['id'] ?? null;
            if(!$id) throw new Exception('ID não fornecido');
            $duration_days = $_GET['duration_days'] ?? 30;
            $response = $manager->renewSubscription($id, $duration_days);
            break;

        case 'plans':
            $active_only = $_GET['active_only'] !== 'false';
            $response = $manager->getPlans($active_only);
            break;

        case 'revenue':
            $response = $manager->getRevenueByPlan();
            break;

        case 'stats':
            $response = $manager->getStatistics();
            break;

        default:
            $response = [
                'success' => false,
                'message' => 'Ação não encontrada',
                'available_actions' => ['list', 'get', 'active', 'create', 'update', 'delete', 'cancel', 'renew', 'plans', 'revenue', 'stats']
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
