<?php
require_once __DIR__ . "/../config/db.php";auth(["admin"]);$s=$pdo->query("SELECT j.id,j.title,j.location,j.job_type,c.company_name FROM jobs j JOIN companies c ON c.id=j.company_id ORDER BY j.created_at DESC");out($s->fetchAll());
