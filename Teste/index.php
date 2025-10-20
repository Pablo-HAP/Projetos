<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8" />
<title>Projeto Básico</title>
<style>
  body { font-family: Arial, sans-serif; background: #f0f0f0; padding: 20px; }
  form { background: #fff; padding: 20px; border-radius: 5px; width: 300px; }
  label, input { display: block; margin-bottom: 10px; width: 100%; }
  input[type="submit"] { background: #007bff; color: white; border: none; padding: 10px; cursor: pointer; border-radius: 3px; }
  input[type="submit"]:hover { background: #0056b3; }
  .error { color: red; font-size: 0.9em; }
  .message { margin-top: 20px; font-weight: bold; }
</style>
</head>
<body>

<?php
$message = '';
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nome = trim($_POST["nome"] ?? '');
    $email = trim($_POST["email"] ?? '');

    if (!$nome || !$email) {
        $message = '<p class="error">Por favor, preencha todos os campos.</p>';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $message = '<p class="error">Email inválido.</p>';
    } else {
        $message = "<p class='message'>Obrigado pelo cadastro, $nome!</p>";
    }
}
?>

<form id="cadastroForm" method="post" action="">
  <label for="nome">Nome:</label>
  <input type="text" id="nome" name="nome" />

  <label for="email">E-mail:</label>
  <input type="text" id="email" name="email" />

  <input type="submit" value="Cadastrar" />
</form>

<?php echo $message; ?>

<script>
document.getElementById('cadastroForm').addEventListener('submit', function(event) {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    let erros = [];

    if (!nome) erros.push("O nome é obrigatório.");
    if (!email) erros.push("O e-mail é obrigatório.");
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) erros.push("Formato de e-mail inválido.");
    }

    if (erros.length > 0) {
        alert(erros.join("\n"));
        event.preventDefault();
    }
});
</script>

</body>
</html>
