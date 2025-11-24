<?php
include 'message.php';

$message = new Message("Hello", "09/25/2025", "Cliff", "May");
$message1 = new Message("Hi", "09/26/2025", "May", "Cliff");
$message2 = new Message("How are you", "09/27/2025", "Raye", "Sam");
displayMessage($message);
displayMessage($message1);
displayMessage($message2);


function displayMessage($message){
echo "The message is: <br>
    {$message->msg} <br>
    date sent: {$message->dateSent} <br>
    sender: {$message->sender} <br>
    receiver: {$message->receiver} <hr>
";
}
?>