<?php
require_once __DIR__ . "/../config/db.php";$u=auth(["candidate"]);if(!isset($_FILES["resume"]))out(["error"=>"Choose a PDF resume"],422);$f=$_FILES["resume"];
if($f["error"]!==UPLOAD_ERR_OK||$f["size"]>2*1024*1024||strtolower(pathinfo($f["name"],PATHINFO_EXTENSION))!=="pdf")out(["error"=>"PDF only, maximum 2 MB"],422);
if(!is_dir(__DIR__."/../uploads/resumes"))mkdir(__DIR__."/../uploads/resumes",0777,true);
$filename=bin2hex(random_bytes(16)).".pdf";if(!move_uploaded_file($f["tmp_name"],__DIR__."/../uploads/resumes/".$filename))out(["error"=>"Upload failed"],500);
$s=$pdo->prepare("UPDATE candidates SET resume=? WHERE user_id=?");$s->execute([$filename,$u["id"]]);out(["message"=>"Resume uploaded"]);
