<?php
class Student{
    public $id;
    public $name;
    public $age;
    public $gender;

    function set_name($name){
        $this->name = $name;
    }
    function get_name(){
        return $this->name;
    }  
}

?>