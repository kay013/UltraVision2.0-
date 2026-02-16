<?php
/**
 * UltraVision Database Connection
 * Classe para gerenciar conexões com o banco de dados MySQL
 */

class Database {
    private $host = 'localhost';
    private $db_name = 'ultravision_db';
    private $user = 'root';
    private $password = '';
    private $port = 3306;
    private $charset = 'utf8mb4';
    private $connection;
    private $stmt;

    /**
     * Conectar ao banco de dados
     */
    public function connect() {
        try {
            $dsn = "mysql:host=" . $this->host . ";port=" . $this->port . ";dbname=" . $this->db_name . ";charset=" . $this->charset;
            
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::ATTR_PERSISTENT => false
            ];

            $this->connection = new PDO($dsn, $this->user, $this->password, $options);
            
            return $this->connection;
        } catch(PDOException $e) {
            echo json_encode([
                'error' => true,
                'message' => 'Erro na conexão: ' . $e->getMessage()
            ]);
            die();
        }
    }

    /**
     * Preparar statement SQL
     */
    public function prepare($query) {
        $this->stmt = $this->connection->prepare($query);
        return $this;
    }

    /**
     * Fazer bind de valores
     */
    public function bind($param, $value, $type = null) {
        if(is_null($type)) {
            switch(true) {
                case is_int($value):
                    $type = PDO::PARAM_INT;
                    break;
                case is_bool($value):
                    $type = PDO::PARAM_BOOL;
                    break;
                case is_null($value):
                    $type = PDO::PARAM_NULL;
                    break;
                default:
                    $type = PDO::PARAM_STR;
            }
        }
        $this->stmt->bindValue($param, $value, $type);
        return $this;
    }

    /**
     * Executar query preparada
     */
    public function execute() {
        try {
            return $this->stmt->execute();
        } catch(PDOException $e) {
            return false;
        }
    }

    /**
     * Obter um único resultado
     */
    public function single() {
        $this->execute();
        return $this->stmt->fetch(PDO::FETCH_ASSOC);
    }

    /**
     * Obter todos os resultados
     */
    public function resultSet() {
        $this->execute();
        return $this->stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Obter quantidade de linhas afetadas
     */
    public function rowCount() {
        return $this->stmt->rowCount();
    }

    /**
     * Obter último ID inserido
     */
    public function lastInsertId() {
        return $this->connection->lastInsertId();
    }

    /**
     * Iniciar transação
     */
    public function beginTransaction() {
        return $this->connection->beginTransaction();
    }

    /**
     * Fazer commit de transação
     */
    public function commit() {
        return $this->connection->commit();
    }

    /**
     * Fazer rollback de transação
     */
    public function rollBack() {
        return $this->connection->rollBack();
    }

    /**
     * Configurar parâmetros de conexão
     */
    public function setConfig($host, $dbname, $user, $password, $port = 3306) {
        $this->host = $host;
        $this->db_name = $dbname;
        $this->user = $user;
        $this->password = $password;
        $this->port = $port;
    }

    /**
     * Obter informações da conexão
     */
    public function getInfo() {
        if($this->connection) {
            return [
                'driver' => $this->connection->getAttribute(PDO::ATTR_DRIVER_NAME),
                'server_version' => $this->connection->getAttribute(PDO::ATTR_SERVER_VERSION)
            ];
        }
        return null;
    }
}

// Função auxiliar para obter instância do banco de dados
function getDatabase() {
    static $db = null;
    if($db === null) {
        $db = new Database();
        $db->connect();
    }
    return $db;
}

// CORS Headers para API
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Tratar preflight requests
if($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
?>
