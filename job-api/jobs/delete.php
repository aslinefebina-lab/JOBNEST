<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["company","admin"]);$d=body();$id=(int)($d["id"]??0);
if($u["role"]==="company"){$s=$pdo->prepare("DELETE j FROM jobs j JOIN companies c ON c.id=j.company_id WHERE j.id=? AND c.user_id=?");$s->execute([$id,$u["id"]]);}
else{$s=$pdo->prepare("DELETE FROM jobs WHERE id=?");$s->execute([$id]);}
if(!$s->rowCount())out(["error"=>"Job not found or access denied"],404);out(["message"=>"Job deleted"]);
