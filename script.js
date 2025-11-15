const ingredientes = document.querySelectorAll('.item');
const dropSlots = document.querySelectorAll('.drop-slot');
let ingredienteActual = null;
let tipoArrastrado = null;

ingredientes.forEach(item => {
    item.addEventListener('dragstart', e => {
        ingredienteActual = item;
        tipoArrastrado = item.classList[1] || item.id.split('-')[1];
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('tipo', tipoArrastrado);
    });

    item.addEventListener('dragend', () => {
        dropSlots.forEach(slot => {
            slot.classList.remove('drag-over', 'drag-invalid');
        });
        ingredienteActual = null;
        tipoArrastrado = null;
    });
});

dropSlots.forEach(slot => {
    
    slot.addEventListener('dragover', e => {
        const tipoEsperado = slot.classList[1] || slot.id.split('-')[1];
        const tipoActual = e.dataTransfer.getData('tipo');
        
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        if (tipoActual === tipoEsperado) {
            slot.classList.add('drag-over');
            slot.classList.remove('drag-invalid');
        } else {
            slot.classList.add('drag-invalid');
            slot.classList.remove('drag-over');
        }
    });

    slot.addEventListener('dragleave', () => {
        slot.classList.remove('drag-over', 'drag-invalid');
    });

    slot.addEventListener('drop', e => {
        e.preventDefault();
        const tipoEsperado = slot.classList[1] || slot.id.split('-')[1];
        const tipoActual = e.dataTransfer.getData('tipo');
        
        if (tipoActual === tipoEsperado && ingredienteActual) {
            ingredienteActual.remove();
            
            const contador = document.getElementById(tipoActual + '-count');
            if (contador) {
                const valorActual = parseInt(contador.textContent) || 0;
                contador.textContent = valorActual + 1;
            }
        }
        
        slot.classList.remove('drag-over', 'drag-invalid');
    });
});

