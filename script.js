// Obtém os elementos do formulário
const bioTextarea = document.getElementById('bio');
const charCountSpan = document.getElementById('current-char-count');
const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
const contratanteCheckbox = document.getElementById('contratante');
const serviceDescriptionTextarea = document.getElementById('service-description');
const serviceValueInput = document.getElementById('service-value');
const finishButton = document.querySelector('.finish-btn');
const uploadButton = document.getElementById('upload-button');
const fileInput = document.getElementById('file-input');
const cameraIconBox = document.querySelector('.camera-icon-box');

// Ação de clique para o input de arquivo
uploadButton.addEventListener('click', function() {
    fileInput.click();
});

// Efeito de animação ao passar o mouse
cameraIconBox.addEventListener('mouseenter', function() {
    cameraIconBox.style.transform = 'translateY(-5px)';
    cameraIconBox.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
});

cameraIconBox.addEventListener('mouseleave', function() {
    cameraIconBox.style.transform = 'translateY(0)';
    cameraIconBox.style.boxShadow = 'none';
});

// Contador de caracteres para a biografia
bioTextarea.addEventListener('input', function() {
    const currentLength = this.value.length;
    charCountSpan.textContent = currentLength;
});

// Função de validação para o botão "Terminar"
function checkFormValidity() {
    // Caso 1: O usuário é um Contratante
    if (contratanteCheckbox.checked) {
        // O botão é habilitado apenas se a biografia estiver preenchida
        const isBioFilled = bioTextarea.value.trim() !== '';
        finishButton.disabled = !isBioFilled;
        return;
    }
    
    // Caso 2: O usuário é um Prestador de Serviço
    const requiredFields = [
        bioTextarea,
        serviceDescriptionTextarea,
        serviceValueInput
    ];
    
    const isFormValid = requiredFields.every(field => field.value.trim() !== '');
    const isAnyCategorySelected = Array.from(categoryCheckboxes).some(checkbox => checkbox.checked);
    
    // O botão é habilitado se todos os campos estão preenchidos E se pelo menos uma categoria foi selecionada
    finishButton.disabled = !(isFormValid && isAnyCategorySelected);
}

// Lógica para desabilitar/habilitar campos e validar
categoryCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (contratanteCheckbox.checked) {
            // Se "Contratante" for selecionado, desmarca todas as outras opções
            categoryCheckboxes.forEach(otherCheckbox => {
                if (otherCheckbox.value !== 'contratante') {
                    otherCheckbox.checked = false;
                }
            });
            
            // Habilita apenas a biografia, desabilita os outros campos
            bioTextarea.disabled = false;
            serviceDescriptionTextarea.disabled = true;
            serviceValueInput.disabled = true;
            
            // Altera a cor de fundo para indicar que estão desativados
            serviceDescriptionTextarea.style.backgroundColor = '#e9ecef';
            serviceValueInput.style.backgroundColor = '#e9ecef';
        } else {
            // Habilita todos os campos
            bioTextarea.disabled = false;
            serviceDescriptionTextarea.disabled = false;
            serviceValueInput.disabled = false;

            // Restaura a cor de fundo
            serviceDescriptionTextarea.style.backgroundColor = '';
            serviceValueInput.style.backgroundColor = '';
        }
        checkFormValidity();
    });
});

// Adiciona "ouvinte" para cada campo para checar a validade
bioTextarea.addEventListener('input', checkFormValidity);
serviceDescriptionTextarea.addEventListener('input', checkFormValidity);
serviceValueInput.addEventListener('input', checkFormValidity);