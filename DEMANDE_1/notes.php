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


if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $note = $_POST['note_classique'] ?? '';
    if ($note == '') {
        echo '<p>Aucune note choisie !</p>';
    } else if (array_key_exists($note, $notes)) {
        echo "La notation américaine pour la note {$note} est {$notes[$note]}";
    } else {
        echo '<p>Note inconnue.</p>';
    }
}
?>