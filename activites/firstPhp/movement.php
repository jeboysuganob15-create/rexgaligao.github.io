<?php
include 'movement.php';

$movement = new Movement(500,1000,250);
$movement->username = "bebeko123";
$movement->level = "99999";
showAttributes($movement);

function showAttributes($movement){
 echo "Your attributes: <br>
                damage: {$movement->dmg} <br>
                health: {$movement->health} <br>
                mana: {$movement->mana} <br>
                ";

}
?>