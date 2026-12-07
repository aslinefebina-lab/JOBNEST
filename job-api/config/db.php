<?php
require_once __DIR__ . "/cors.php";
try {
  $pdo = new PDO("mysql:host=localhost;dbname=job_portal_db;charset=utf8mb4", "root", "", [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
  ]);
} catch (Throwable $e) { http_response_code(500); echo json_encode(["error"=>"Database connection failed. Import database.sql"]); exit; }
function body(){ return json_decode(file_get_contents("php://input"), true) ?? []; }
function out($data,$code=200){ http_response_code($code); echo json_encode($data); exit; }
function auth($roles=[]){
  global $pdo;
  $h=$_SERVER["HTTP_AUTHORIZATION"]??$_SERVER["REDIRECT_HTTP_AUTHORIZATION"]??"";
  if(!$h && function_exists("getallheaders")) {
    $headers=getallheaders();
    $h=$headers["Authorization"]??$headers["authorization"]??"";
  }
  $token=preg_replace('/^Bearer\s+/i','',$h);
  if(!$token) out(["error"=>"Login required"],401);
  $s=$pdo->prepare("SELECT id,name,email,role,status FROM users WHERE token=? LIMIT 1");
  $s->execute([$token]); $u=$s->fetch();
  if(!$u || $u["status"]!=="active") out(["error"=>"Invalid or inactive session"],401);
  if($roles && !in_array($u["role"],$roles,true)) out(["error"=>"Access denied"],403);
  return $u;
}
