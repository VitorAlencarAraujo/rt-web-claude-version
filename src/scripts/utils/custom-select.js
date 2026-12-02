
const selectElements = document.querySelectorAll('.select-container select');

const choicesInstances = new Map();

selectElements.forEach((select) => {

    const choices = new Choices(select, {
        searchEnabled: false,
        shouldSort: false,
        itemSelectText: '',
        placeholder: true,
        placeholderValue: 'Selecione',
        allowHTML: false,
        position: 'bottom'
    });

    choicesInstances.set(select.id, choices);

});

const animalSelect = document.querySelector('#animal');
const raceSelect = document.querySelector('#race');

const animalChoices = choicesInstances.get('animal');
const raceChoices = choicesInstances.get('race');

const animalBreeds = {

    cat: [
        'Persa',
        'Siamês',
        'Maine Coon',
        'Ragdoll',
        'Sphynx',
        'Angorá',
        'Bengal',
        'British Shorthair',
        'Azul Russo',
        'SRD (Sem raça definida)'
    ],

    dog: [
        'Golden Retriever',
        'Labrador',
        'Poodle',
        'Bulldog Francês',
        'Pastor Alemão',
        'Shih Tzu',
        'Yorkshire Terrier',
        'Husky Siberiano',
        'Pinscher',
        '(Sem raça definida)'
    ]

};

animalSelect.addEventListener('change', () => {

    const selectedAnimal = animalSelect.value;

    raceChoices.clearChoices();

    if (!selectedAnimal || !animalBreeds[selectedAnimal]) {

        raceChoices.setChoices([
            {
                value: '',
                label: 'Aguardando animal...',
                selected: true,
                disabled: true,
                placeholder: true
            }
        ], 'value', 'label', true);

        raceChoices.disable();

        return;
    }

    const breeds = animalBreeds[selectedAnimal].map((breed) => ({
        value: breed,
        label: breed
    }));

    raceChoices.setChoices([
        {
            value: '',
            label: 'Selecione',
            selected: true,
            disabled: true,
            placeholder: true
        },
        ...breeds
    ], 'value', 'label', true);

    raceChoices.enable();

});

// Datas (próximos 7 dias, exceto domingo) e horários de atendimento (08h–20h)
const dateChoices = choicesInstances.get('date');
const timeChoices = choicesInstances.get('time');
const dayFmt = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
const days = [];
for (const d = new Date(); days.length < 7;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push({ value: d.toISOString().slice(0, 10), label: dayFmt.format(d) });
}
const times = Array.from({ length: 12 }, (_, i) => {
    const h = String(8 + i).padStart(2, '0');
    return { value: `${h}:00`, label: `${h}h00` };
});
const withPlaceholder = (label, items) =>
    [{ value: '', label, selected: true, disabled: true, placeholder: true }, ...items];
dateChoices.setChoices(withPlaceholder('Selecione a data', days), 'value', 'label', true);
timeChoices.setChoices(withPlaceholder('Selecione um horário', times), 'value', 'label', true);
