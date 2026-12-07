<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["company"]);$d=body();$status=$d["status"]??"";if(!in_array($status,["Shortlisted","Rejected","Hired","Applied"]))out(["error"=>"Invalid status"],422);
$s=$pdo->prepare("UPDATE applications a JOIN jobs j ON j.id=a.job_id JOIN companies c ON c.id=j.company_id SET a.status=? WHERE a.id=? AND c.user_id=?");$s->execute([$status,(int)($d["id"]??0),$u["id"]]);if(!$s->rowCount())out(["error"=>"Application not found or not yours"],404);out(["message"=>"Application status updated"]);
