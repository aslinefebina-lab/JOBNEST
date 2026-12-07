<?php
require_once __DIR__ . "/../config/db.php"; $u=auth(); $s=$pdo->prepare("UPDATE users SET token=NULL WHERE id=?"); $s->execute([$u["id"]]); out(["message"=>"Logged out"]);
