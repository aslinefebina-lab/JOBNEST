<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["company"]);$s=$pdo->prepare("SELECT j.*, (SELECT COUNT(*) FROM applications a WHERE a.job_id=j.id) applicants FROM jobs j JOIN companies c ON c.id=j.company_id WHERE c.user_id=? ORDER BY j.created_at DESC");$s->execute([$u["id"]]);out($s->fetchAll());
