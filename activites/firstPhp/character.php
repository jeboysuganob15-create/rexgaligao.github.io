<?php
class Character{
    public $username;
    public $level;

    function __construct($username, $level){
        $this->username = $username;
        $this->level = $level;
    }
    function __destruct(){
        echo "Welcome to the game {$this->username}, 
        <br> You are now level {$this->level} <hr>";
    }
}
?>