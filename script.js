document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const formContainer = document.getElementById('form-container');
    const thankYouMessage = document.getElementById('thank-you-message');

    
    const planetName = document.getElementById('planet-name');
    const antennaCount = document.getElementById('antenna-count');
    const alienId = document.getElementById('alien-id');
    const humanPhrase = document.getElementById('human-phrase');
    const purpose = document.getElementById('purpose');
    const spaceshipType = document.getElementById('spaceship-type');
    const landingDate = document.getElementById('landing-date');
    const declaration = document.getElementById('declaration');

    const planetNameError = document.getElementById('planet-name-error');
    const antennaCountError = document.getElementById('antenna-count-error');
    const alienIdError = document.getElementById('alien-id-error');
    const humanPhraseError = document.getElementById('human-phrase-error');
    const purposeError = document.getElementById('purpose-error');
    const spaceshipTypeError = document.getElementById('spaceship-type-error');
    const landingDateError = document.getElementById('landing-date-error');
    const declarationError = document.getElementById('declaration-error');

    const inputs = [planetName, antennaCount, alienId, humanPhrase, purpose, spaceshipType, landingDate, declaration];


    const showError = (input, errorElement, message) => {
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        input.classList.add('input-error');
    };

    const hideError = (input, errorElement) => {
        errorElement.classList.add('hidden');
        input.classList.remove('input-error');
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

   
        inputs.forEach(input => {
            const errorEl = document.getElementById(`${input.id}-error`);
            if (errorEl) {
                hideError(input, errorEl);
            } else { 
                hideError(declaration, declarationError);
            }
        });

   
        const planetNameRegex = /(?=.*\d)(?=.*[aeiouAEIOU])/;
        if (!planetNameRegex.test(planetName.value)) {
            showError(planetName, planetNameError, 'Designation must include a vowel and a digit.');
            isValid = false;
        }

    
        if (antennaCount.value === '' || parseInt(antennaCount.value) % 2 !== 0) {
            showError(antennaCount, antennaCountError, 'Antennae count must be a valid even number.');
            isValid = false;
        }

  
        const alienIdRegex = /^ZOR-[A-Z]{2}_\d{4}@UFO$/i;
        if (!alienIdRegex.test(alienId.value)) {
            showError(alienId, alienIdError, 'ID format must be ZOR-XX_1234@UFO.');
            isValid = false;
        }

      
        const humanPhraseRegex = /[^\p{L}\p{N}\s]/u;
        if (!humanPhraseRegex.test(humanPhrase.value)) {
            showError(humanPhrase, humanPhraseError, 'Transmission must contain punctuation or an emoji.');
            isValid = false;
        }

        if (purpose.value === 'Select Directive...') {
            showError(purpose, purposeError, 'Please select a visit directive.');
            isValid = false;
        }
        
     
        if (spaceshipType.value.trim() === '') {
            showError(spaceshipType, spaceshipTypeError, 'Vessel classification is required.');
            isValid = false;
        }

        const today = new Date();
        const selectedDate = new Date(landingDate.value);
        today.setHours(0, 0, 0, 0); 
        if (!landingDate.value || selectedDate <= today) {
            showError(landingDate, landingDateError, 'Arrival timestamp must be a future date.');
            isValid = false;
        }

  
        if (!declaration.checked) {
            showError(declaration, declarationError, 'You must swear to uphold the Galactic Codex.');
            isValid = false;
        }

    
        if (isValid) {
            console.log('Form is valid. Submitting...');
            formContainer.classList.add('hidden');
            thankYouMessage.classList.remove('hidden');
        } else {
             console.log('Form is invalid.');
        }
    });
});
