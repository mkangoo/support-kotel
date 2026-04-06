<?php

$con = mysqli_connect("localhost", "root", "", "userMessage");

if ($con == false) {

print("Ошибка подключения: " . mysqli_connect_error());

print("<br/>");

}

else {

print("Соединение установлено");
print("<br/>");

$name = isset($_POST['username']) ? trim($_POST['username']) : null;
$problem = isset($_POST['message']) ? trim($_POST['message']) : null;

$sql = "INSERT INTO context SET name = '$name', problem = '$problem'";

$result = mysqli_query($con, $sql);

if (!$result){

$error = mysqli_error($con);

print("Ошибка MySQL: " . $error);

print("<br/>");

}

else {

print("Запись добавлена");

print("<br/>");

}

}

?>