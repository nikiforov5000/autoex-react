<?php
/**
 * Contact form mail endpoint for autoex.kz.
 *
 * Responds with plain text: "success" (200), "invalid" (422), "error" (500).
 * Lives in public/api/ so `npm run build` copies it to build/api/ and it is
 * deployed to Plesk together with the static site. Recipient and sender can be
 * overridden with a git-ignored public/api/config.php returning an array.
 */

header("Content-Type: text/plain; charset=UTF-8");
header("X-Content-Type-Options: nosniff");
header("Cache-Control: no-store");

$config = [
    "to"      => "dudnikova.marina@gmail.com",
    "from"    => "info@autoex.kz",
    "subject" => "Autoex.kz Form Submission",
];
// Optional local override, kept out of git (see README).
$overrideFile = __DIR__ . "/config.php";
if (is_file($overrideFile)) {
    $override = include $overrideFile;
    if (is_array($override)) {
        $config = array_merge($config, $override);
    }
}
$to      = $config["to"];
$from    = $config["from"];
$subject = $config["subject"];

function fail(int $code, string $text): void {
    http_response_code($code);
    echo $text;
    exit;
}

/** Strip control characters and line breaks so a value is safe inside a mail header. */
function headerSafe(string $value): string {
    return trim(preg_replace('/[\r\n\t\x00-\x1F\x7F]+/', ' ', $value));
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Allow: POST");
    fail(405, "error");
}

// Honeypot: real users never see or fill this field.
if (!empty($_POST["website"])) {
    // Pretend it worked so bots do not adapt.
    echo "success";
    exit;
}

$name    = isset($_POST["name"])    ? trim((string) $_POST["name"])    : "";
$email   = isset($_POST["email"])   ? trim((string) $_POST["email"])   : "";
$phone   = isset($_POST["phone"])   ? trim((string) $_POST["phone"])   : "";
$message = isset($_POST["message"]) ? trim((string) $_POST["message"]) : "";

if ($name === "" || $email === "" || $phone === "" || $message === "") {
    fail(422, "invalid");
}
if (mb_strlen($name) > 100 || mb_strlen($phone) > 30) {
    fail(422, "invalid");
}
if (mb_strlen($message) < 5 || mb_strlen($message) > 1000) {
    fail(422, "invalid");
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) {
    fail(422, "invalid");
}
if (!preg_match('/^[0-9+\-\s().]{5,30}$/', $phone)) {
    fail(422, "invalid");
}

$name  = headerSafe($name);
$phone = headerSafe($phone);

$body = "Name: $name\nEmail: $email\nPhone: $phone\n\nMessage:\n$message\n";

$headers = [
    "From: Autoex.kz <$from>",
    "Reply-To: $email",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: 8bit",
];

$encodedSubject = "=?UTF-8?B?" . base64_encode($subject) . "?=";

if (@mail($to, $encodedSubject, $body, implode("\r\n", $headers), "-f$from")) {
    echo "success";
} else {
    fail(500, "error");
}
