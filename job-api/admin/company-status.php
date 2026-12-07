<?php
require_once __DIR__ . "/../config/db.php";auth(["admin"]);$d=body();if(!in_array($d["status"]??"",["active","blocked","pending"]))out(["error"=>"Invalid status"],422);$s=$pdo->prepare("UPDATE users SET status=? WHERE id=? AND role='company'");$s->execute([$d["status"],(int)($d["user_id"]??0)]);out(["message"=>"Company status updated"]);
