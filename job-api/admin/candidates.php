<?php
require_once __DIR__ . "/../config/db.php";auth(["admin"]);$s=$pdo->query("SELECT u.id,u.name,u.email,u.status,c.skills,c.experience_years FROM users u JOIN candidates c ON c.user_id=u.id ORDER BY u.id DESC");out($s->fetchAll());
