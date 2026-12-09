<?php
// Recibe el formulario de /diagnostico y lo envía por SMTP (sin servicios de terceros).
// Las credenciales viven en api/config.php (no está en el repositorio). Ver config.ejemplo.php.
header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");
header("X-Content-Type-Options: nosniff");

function salir($ok, $codigo = 200) { http_response_code($codigo); echo json_encode(["ok" => $ok]); exit; }
function limpia($v, $max) { return mb_substr(trim(preg_replace('/[\r\n]+/', " ", (string)($v ?? ""))), 0, $max); }

if ($_SERVER["REQUEST_METHOD"] !== "POST") salir(false, 405);

$cfg = @include __DIR__ . "/config.php";
if (!is_array($cfg) || empty($cfg["host"]) || empty($cfg["user"]) || empty($cfg["pass"])) { error_log("[diagnostico] SMTP sin configurar"); salir(false, 500); }

// Límite sencillo por IP: 5 envíos cada 10 minutos.
$ip = $_SERVER["REMOTE_ADDR"] ?? "x";
$archivo = sys_get_temp_dir() . "/pdq_rate_" . md5($ip);
$marcas = array_filter(@json_decode(@file_get_contents($archivo), true) ?: [], fn($t) => time() - $t < 600);
if (count($marcas) >= 5) salir(false, 429);

$d = json_decode(file_get_contents("php://input"), true);
if (!is_array($d)) salir(false, 400);
if (!empty($d["_honey"])) salir(true); // bot: se ignora en silencio

$nombre = limpia($d["nombre"] ?? "", 80);
$correo = limpia($d["correo"] ?? "", 120);
$whatsapp = limpia($d["whatsapp"] ?? "", 20);
$negocio = limpia($d["negocio"] ?? "", 120);
$reto = mb_substr(trim((string)($d["reto"] ?? "")), 0, 1000);
if ($nombre === "" || $negocio === "" || $reto === "" || ($d["privacidad"] ?? false) !== true) salir(false, 400);
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) salir(false, 400);
if (strlen(preg_replace('/\D/', "", $whatsapp)) !== 10) salir(false, 400);

$marcas[] = time();
@file_put_contents($archivo, json_encode(array_values($marcas)));

$filas = ["Nombre" => $nombre, "Correo" => $correo, "WhatsApp" => $whatsapp, "Negocio" => $negocio, "Lo que más lo frena" => $reto, "Aceptó aviso de privacidad" => "Sí"];
$texto = ""; $html = '<table cellpadding="8" style="font-family:Arial,sans-serif;border-collapse:collapse">';
foreach ($filas as $k => $v) {
  $texto .= "$k: $v\r\n";
  $html .= '<tr><th align="left" style="border:1px solid #ddd;background:#f6f6f6">' . htmlspecialchars($k) . '</th><td style="border:1px solid #ddd">' . nl2br(htmlspecialchars($v)) . '</td></tr>';
}
$html .= "</table>";

$para = $cfg["to"] ?? $cfg["user"];
$de = $cfg["from"] ?? $cfg["user"];
$asunto = "Nueva solicitud de diagnóstico · " . $nombre;
$limite = "pdq_" . bin2hex(random_bytes(8));
$cuerpo = "--$limite\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($texto))
        . "--$limite\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html))
        . "--$limite--\r\n";
$cabeceras = implode("\r\n", [
  "Date: " . date("r"),
  "From: =?UTF-8?B?" . base64_encode("Punto de Quiebre (sitio web)") . "?= <$de>",
  "To: <$para>",
  "Reply-To: =?UTF-8?B?" . base64_encode($nombre) . "?= <$correo>",
  "Subject: =?UTF-8?B?" . base64_encode($asunto) . "?=",
  "Message-ID: <" . bin2hex(random_bytes(12)) . "@puntodequiebre.pro>",
  "MIME-Version: 1.0",
  "Content-Type: multipart/alternative; boundary=\"$limite\"",
]);

function leer($f) { $r = ""; while (($l = fgets($f, 515)) !== false) { $r .= $l; if (strlen($l) < 4 || $l[3] === " ") break; } return $r; }
function cmd($f, $c, $espera) { if ($c !== null) fwrite($f, $c . "\r\n"); $r = leer($f); if (strpos($r, (string)$espera) !== 0) throw new Exception("SMTP: esperaba $espera y recibí " . trim($r)); return $r; }

try {
  $puerto = (int)($cfg["port"] ?? 465);
  $f = @stream_socket_client(($puerto === 465 ? "ssl://" : "tcp://") . $cfg["host"] . ":" . $puerto, $en, $es, 15);
  if (!$f) throw new Exception("No se pudo conectar: $es");
  stream_set_timeout($f, 20);
  cmd($f, null, 220);
  cmd($f, "EHLO puntodequiebre.pro", 250);
  if ($puerto !== 465) { cmd($f, "STARTTLS", 220); stream_socket_enable_crypto($f, true, STREAM_CRYPTO_METHOD_TLS_CLIENT); cmd($f, "EHLO puntodequiebre.pro", 250); }
  cmd($f, "AUTH LOGIN", 334);
  cmd($f, base64_encode($cfg["user"]), 334);
  cmd($f, base64_encode($cfg["pass"]), 235);
  cmd($f, "MAIL FROM:<" . $cfg["user"] . ">", 250);
  cmd($f, "RCPT TO:<$para>", 250);
  cmd($f, "DATA", 354);
  fwrite($f, preg_replace('/^\./m', '..', $cabeceras . "\r\n\r\n" . $cuerpo) . "\r\n.\r\n");
  cmd($f, null, 250);
  fwrite($f, "QUIT\r\n"); fclose($f);
  salir(true);
} catch (Throwable $e) {
  error_log("[diagnostico] " . $e->getMessage());
  salir(false, 502);
}
