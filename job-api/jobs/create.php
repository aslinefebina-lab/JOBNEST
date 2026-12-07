<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["company"]);$co=$pdo->prepare("SELECT id FROM companies WHERE user_id=?");$co->execute([$u["id"]]);$company=$co->fetch();if(!$company)out(["error"=>"Company profile missing"],400);
$d=body();$title=trim($d["title"]??"");$min=(int)($d["salary_min"]??0);$max=(int)($d["salary_max"]??0);$date=$d["last_date"]??"";
if(!$title||$max<$min||!$date||$date<=date("Y-m-d"))out(["error"=>"Enter a title, valid salary range and future last date"],422);
$s=$pdo->prepare("INSERT INTO jobs(company_id,category_id,title,description,location,job_type,salary_min,salary_max,last_date) VALUES(?,?,?,?,?,?,?,?,?)");
$s->execute([$company["id"],$d["category_id"]??1,$title,$d["description"]??"",$d["location"]??"", $d["job_type"]??"Full-time",$min,$max,$date]);out(["message"=>"Job posted","id"=>$pdo->lastInsertId()]);
