const mesajeEroare = {
    telefon: {
        valueMissing: 'Scrieți numărul de telefon mobil pentru primirea biletului.',
        patternMismatch: 'Numărul de telefon trebuie să aibă exact 10 cifre și să înceapă cu 07 (ex.: 0722123456).'
    },
    email: {
        valueMissing: 'Scrieți adresa de e-mail unde să trimitem confirmarea.',
        typeMismatch: 'Adresa de e-mail trebuie să conțină caracterul @ și un domeniu valid (ex.: nume@domeniu.ro).'
    },
    cantitate: {
        valueMissing: 'Scrieți câte locuri/bilete doriți (între 1 și 5).',
        badInput: 'Introduceți doar cifre întregi (ex.: 2).',
        rangeUnderflow: 'Rezervați cel puțin un loc.',
        rangeOverflow: 'Puteți rezerva cel mult 5 locuri la o achiziție.'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const formular = document.getElementById('formular-plata');
    if (!formular) return;

    const campuri = [
        document.getElementById('telefon'),
        document.getElementById('email'),
        document.getElementById('cantitate')
    ].filter(Boolean);

    function verificaCamp(camp) {
        let mesaj = '';
        const reguli = mesajeEroare[camp.id];

        if (reguli) {
            for (const motiv in reguli) {
                if (camp.validity[motiv]) {
                    mesaj = reguli[motiv];
                    break;
                }
            }
        }

        const divEroare = document.getElementById('err-' + camp.id);
        if (divEroare) divEroare.textContent = mesaj;

        camp.classList.toggle('is-invalid', mesaj !== '');
        return mesaj === '';
    }

    function verificaNumerar() {
        const radioNumerar = document.getElementById('metodaNumerar');
        if (!radioNumerar || !radioNumerar.checked) return true;

        const sumaInput = document.getElementById('sumaNumerar');
        const errDiv = document.getElementById('err-sumaNumerar');
        if (!sumaInput || !errDiv) return true;

        const totalText = document.getElementById('total-plata').textContent;
        const totalDatorat = parseFloat(totalText) || 0;
        const valoareIntrodusa = parseFloat(sumaInput.value) || 0;

        if (!sumaInput.value) {
            errDiv.textContent = 'Introduceți suma sau bancnota oferită (ex.: 10 sau 50 LEI).';
            sumaInput.classList.add('is-invalid');
            return false;
        } else if (valoareIntrodusa < totalDatorat) {
            errDiv.textContent = `Suma introdusă este insuficientă. Mai aveți de achitat ${(totalDatorat - valoareIntrodusa).toFixed(1)} LEI.`;
            sumaInput.classList.add('is-invalid');
            return false;
        } else {
            errDiv.textContent = '';
            sumaInput.classList.remove('is-invalid');
            return true;
        }
    }

    campuri.forEach(camp => {
        camp.addEventListener('blur', () => {
            if (camp.value) verificaCamp(camp);
        });
        camp.addEventListener('input', () => {
            if (camp.classList.contains('is-invalid')) verificaCamp(camp);
        });
    });

    const sumaInput = document.getElementById('sumaNumerar');
    if (sumaInput) {
        sumaInput.addEventListener('input', () => {
            if (sumaInput.classList.contains('is-invalid')) verificaNumerar();
        });
    }

    formular.addEventListener('submit', (e) => {
        e.preventDefault();

        let esteValid = true;
        let primulInvalid = null;

        campuri.forEach(camp => {
            if (!verificaCamp(camp)) {
                esteValid = false;
                if (!primulInvalid) primulInvalid = camp;
            }
        });

        if (!verificaNumerar()) {
            esteValid = false;
            if (!primulInvalid) primulInvalid = document.getElementById('sumaNumerar');
        }

        if (!esteValid) {
            if (primulInvalid) primulInvalid.focus();
            return;
        }

        const btnSubmit = document.getElementById('btn-submit');
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Se procesează achitarea...';

        setTimeout(() => {
            const tel = encodeURIComponent(document.getElementById('telefon').value);
            const email = encodeURIComponent(document.getElementById('email').value);
            const metoda = document.getElementById('metodaNumerar').checked ? 'numerar' : 'card';
            const tip = encodeURIComponent(document.getElementById('tip-bilet').textContent);
            const cantitate = encodeURIComponent(document.getElementById('cantitate').value);
            const total = encodeURIComponent(parseFloat(document.getElementById('total-plata').textContent).toFixed(1));
            const pretUnitar = encodeURIComponent(parseFloat(document.getElementById('badge-pret-unitar').textContent));

            window.location.href = `confirmare.html?telefon=${tel}&email=${email}&metoda=${metoda}&tip=${tip}&cantitate=${cantitate}&total=${total}&pret=${pretUnitar}`;
        }, 1100);
    });
});