<?php
require_once __DIR__ . "/../config/db.php";
$u = auth(["candidate"]);
$d = body();
$job = filter_var($d["job_id"] ?? null, FILTER_VALIDATE_INT);
if (!$job || $job < 1) out(["error" => "Please select a valid job."], 422);
$note = trim((string)($d["cover_note"] ?? ""));
if (mb_strlen($note) > 2000) out(["error" => "Cover note must be 2,000 characters or fewer."], 422);
$s = $pdo->prepare("SELECT id,last_date FROM jobs WHERE id=? LIMIT 1");
$s->execute([$job]);
$j = $s->fetch();
if (!$j || empty($j["last_date"]) || $j["last_date"] < date("Y-m-d")) out(["error" => "This job is unavailable or its application deadline has passed."], 422);
$c = $pdo->prepare("SELECT id,resume FROM candidates WHERE user_id=? LIMIT 1");
$c->execute([$u["id"]]);
$candidate = $c->fetch();
if (!$candidate) out(["error" => "Candidate profile not found. Please complete your profile."], 422);
if (empty($candidate["resume"])) out(["error" => "Please upload your PDF resume in Candidate Profile before applying."], 422);
$exists = $pdo->prepare("SELECT id FROM applications WHERE job_id=? AND candidate_id=? LIMIT 1");
$exists->execute([$job, $candidate["id"]]);
if ($exists->fetch()) out(["error" => "You have already applied for this job."], 409);
try {
  $q = $pdo->prepare("INSERT INTO applications(job_id,candidate_id,cover_note) VALUES(?,?,?)");
  $q->execute([$job, $candidate["id"], $note]);
  out(["message" => "Application submitted successfully.", "application_id" => (int)$pdo->lastInsertId()]);
} catch (PDOException $e) {
  if ($e->getCode() === "23000") out(["error" => "You have already applied for this job."], 409);
  error_log("JOBNEST application error: " . $e->getMessage());
  out(["error" => "We could not submit your application. Please try again."], 500);
}
