<?php
require_once __DIR__ . "/../config/db.php";
$s=$pdo->prepare("SELECT j.*,c.company_name,c.about company_about,cat.name category_name FROM jobs j JOIN companies c ON c.id=j.company_id LEFT JOIN categories cat ON cat.id=j.category_id WHERE j.id=?");$s->execute([(int)($_GET["id"]??0)]);$j=$s->fetch();if(!$j)out(["error"=>"Job not found"],404);out($j);
