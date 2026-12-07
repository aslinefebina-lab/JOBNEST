<?php
require_once __DIR__ . "/../config/db.php";
$d=body(); $name=trim($d["name"]??""); $email=strtolower(trim($d["email"]??"")); $pass=$d["password"]??""; $role=$d["role"]??"candidate";
if(!$name || !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($pass)<6 || !in_array($role,["candidate","company"])) out(["error"=>"Enter valid details. Password must be at least 6 characters."],422);
try {
 $pdo->beginTransaction();
 $status=$role==="company"?"pending":"active";
 $s=$pdo->prepare("INSERT INTO users(name,email,password,role,status) VALUES(?,?,?,?,?)");
 $s->execute([$name,$email,password_hash($pass,PASSWORD_DEFAULT),$role,$status]); $uid=(int)$pdo->lastInsertId();
 if($role==="company") { $c=$pdo->prepare("INSERT INTO companies(user_id,company_name,website,location,about) VALUES(?,?,?,?,?)"); $c->execute([$uid,$d["company_name"]??$name,$d["website"]??"",$d["location"]??"",$d["about"]??""]); }
 else { $c=$pdo->prepare("INSERT INTO candidates(user_id) VALUES(?)"); $c->execute([$uid]); }
 $pdo->commit(); out(["message"=>$role==="company"?"Registered. Waiting for admin approval.":"Account created. Please log in."]);
} catch(Throwable $e){ if($pdo->inTransaction())$pdo->rollBack(); out(["error"=>"Email already registered or registration failed"],409); }
