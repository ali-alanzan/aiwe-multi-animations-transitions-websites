<?php 

define('__CONFIG__', true); require_once('../../inc/filters.php');require_once('../../inc/DB.php'); ?>
<?php 
if($_SERVER['REQUEST_METHOD'] !== 'POST'):
	exit;
else:
	$return = [];
	if(isset($_POST['type']) && !empty($_POST['type'])):
		switch (true) {
			case 'connect':
				$posts = [
					'name' => Filter::String($_POST['name']),
					'email' => Filter::Email($_POST['email']),
					'message' => Filter::String($_POST['message']),
					'ip' => $_SERVER['REMOTE_ADDR']
				];
				if(!empty($posts['email']) && !empty($posts['name']) &&  !empty($posts['message'])):
					$con = DB::getConnection();
					$ins_cn = $con->prepare("INSERT INTO connect (cn_name, cn_email, cn_message, cn_ip) VALUES (:name, :email, :message, :ip)");
					foreach ($posts as $key => $value) {
						$ins_cn->bindParam(':'.$key, $posts[$key], PDO::PARAM_STR);
					}
					$ins_cn->execute();
					if($ins_cn->rowCount()):
						$return['success'] = 'connect';
					endif;
				endif;
				break;
			default:
				exit;
				break;
		}
	else:
		exit;
	endif;
	echo json_encode($return, JSON_UNESCAPED_UNICODE);exit;
endif;
?>