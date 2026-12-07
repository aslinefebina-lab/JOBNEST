<?php
require_once __DIR__ . "/../config/db.php";
$where=["u.status='active'"]; $args=[];
foreach(["keyword"=>"(j.title LIKE ? OR j.description LIKE ? OR c.company_name LIKE ?)","category"=>"j.category_id=?","location"=>"j.location LIKE ?","type"=>"j.job_type=?"] as $k=>$clause){
 $v=trim($_GET[$k]??""); if($v!==""){ $where[]=$clause; if($k==="keyword"){ $args[]="%$v%";$args[]="%$v%";$args[]="%$v%"; } elseif($k==="location")$args[]="%$v%"; else $args[]=$v; }
}
$page=max(1,(int)($_GET["page"]??1)); $limit=10; $offset=($page-1)*$limit; $w=implode(" AND ",$where);
$count=$pdo->prepare("SELECT COUNT(*) n FROM jobs j JOIN companies c ON c.id=j.company_id JOIN users u ON u.id=c.user_id WHERE $w"); $count->execute($args); $total=(int)$count->fetch()["n"];
$sql="SELECT j.*,c.company_name,cat.name category_name FROM jobs j JOIN companies c ON c.id=j.company_id JOIN users u ON u.id=c.user_id LEFT JOIN categories cat ON cat.id=j.category_id WHERE $w ORDER BY j.created_at DESC LIMIT $limit OFFSET $offset";
$s=$pdo->prepare($sql);$s->execute($args);out(["jobs"=>$s->fetchAll(),"total"=>$total,"page"=>$page,"pages"=>max(1,(int)ceil($total/$limit))]);
