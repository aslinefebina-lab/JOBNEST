<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["candidate"]);
if($_SERVER["REQUEST_METHOD"]==="POST"){$d=body();$s=$pdo->prepare("UPDATE candidates SET phone=?,skills=?,experience_years=? WHERE user_id=?");$s->execute([$d["phone"]??"",$d["skills"]??"",(int)($d["experience_years"]??0),$u["id"]]);out(["message"=>"Profile saved"]);}
$s=$pdo->prepare("SELECT phone,skills,experience_years,resume FROM candidates WHERE user_id=?");$s->execute([$u["id"]]);out($s->fetch()?:[]);
