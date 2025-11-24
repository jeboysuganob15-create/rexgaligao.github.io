<?php
include 'student.php';

$student1 = new Student();
$student1->set_name("Cliff");
$student1->id = 1001;
$student1->age = 26;
$student1->gender = "Male";

echo "The name is: {$student1->get_name()} <br>";
echo "The id is: {$student1->id} <br>";
echo "The age is: {$student1->age} <br>";
echo "The gender is: {$student1->gender} <br>";
?>