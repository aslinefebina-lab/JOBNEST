<?php
require_once __DIR__ . "/../config/db.php";auth(["admin"]);$s=$pdo->query("SELECT c.id,c.company_name,c.website,c.location,u.email,u.status,u.id user_id FROM companies c JOIN users u ON u.id=c.user_id ORDER BY c.id DESC");out($s->fetchAll());
