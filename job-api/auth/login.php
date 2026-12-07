<?php
require_once __DIR__ . "/../config/db.php";
$d=body(); $s=$pdo->prepare("SELECT * FROM users WHERE email=?"); $s->execute([strtolower(trim($d["email"]??""))]); $u=$s->fetch();
if(!$u || !password_verify($d["password"]??"",$u["password"])) out(["error"=>"Incorrect email or password"],401);
if($u["status"]==="blocked") out(["error"=>"This account is blocked"],403);
$token=bin2hex(random_bytes(32)); $q=$pdo->prepare("UPDATE users SET token=? WHERE id=?"); $q->execute([$token,$u["id"]]);
out(["token"=>$token,"user"=>["id"=>$u["id"],"name"=>$u["name"],"email"=>$u["email"],"role"=>$u["role"],"status"=>$u["status"]]]);
