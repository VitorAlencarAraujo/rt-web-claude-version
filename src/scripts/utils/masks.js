/* fields masks */
$('#cpf').mask('000.000.000-00', {reverse: true});
$('#date').mask('00/00/0000');
$('#phone').mask('(00) 00000-0000');
$('#cep').mask('00000-000');

/* name */
const nameInput = document.querySelector('#name');

nameInput.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^\p{L}\s'-]/gu, '');
}); 