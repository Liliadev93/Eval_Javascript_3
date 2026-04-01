<?php

$notes = [
    'do'  => 'C',
    'ré'  => 'D',
    'mi'  => 'E',
    'fa'  => 'F',
    'sol' => 'G',
    'la'  => 'A',
    'si'  => 'B',
];
?>

<form id="form1" action="notes.php" method="POST">
    <select name="note_classique">
        <option value="">-- Choisir une note --</option>
        <?php foreach ($notes as $classique => $americain) : ?>
            <option value="<?= $classique ?>"><?= $classique ?></option>
        <?php endforeach; ?>
    </select>
</form>