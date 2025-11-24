<?php
class Message{
    public $msg;
    public $dateSent;
    public $sender;
    Public $receiver;
    
    function __construct($msg, $dateSent, $sender, $receiver){
        $this->msg = $msg;
        $this->dateSent = $dateSent;
        $this->sender = $sender;
        $this->receiver = $receiver;
    }

}
?>