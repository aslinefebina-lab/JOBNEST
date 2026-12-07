<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["company"]);$d=body();$id=(int)($d["id"]??0);$s=$pdo->prepare("SELECT j.id FROM jobs j JOIN companies c ON c.id=j.company_id WHERE j.id=? AND c.user_id=?");$s->execute([$id,$u["id"]]);if(!$s->fetch())out(["error"=>"Job not found or not yours"],403);
$min=(int)($d["salary_min"]??0);$max=(int)($d["salary_max"]??0);if($max<$min||($d["last_date"]??"")<=date("Y-m-d"))out(["error"=>"Invalid salary or deadline"],422);
$q=$pdo->prepare("UPDATE jobs SET category_id=?,title=?,description=?,location=?,job_type=?,salary_min=?,salary_max=?,last_date=? WHERE id=?");$q->execute([$d["category_id"]??1,$d["title"],$d["description"],$d["location"],$d["job_type"],$min,$max,$d["last_date"],$id]);out(["message"=>"Job updated"]);
