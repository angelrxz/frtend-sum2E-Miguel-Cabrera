document.addEventListener('DOMContentLoaded', function () {
  const especialidadSelect = document.getElementById('especialidad');
  const medicoSelect = document.getElementById('medico');
  const modalidadSelect = document.getElementById('modalidad');
  const plataformaField = document.getElementById('plataformaField');
  const coberturaSelect = document.getElementById('cobertura');
  const credencialField = document.getElementById('credencialField');
  const planField = document.getElementById('planField');
  const numeroCredencialInput = document.getElementById('numeroCredencial');
  const planCoberturaInput = document.getElementById('planCobertura');
  const primeraVisitaCheckbox = document.getElementById('primeraVisita');
  const comoNosConocioField = document.getElementById('comoNosConocioField');
  const estudiosPreviosCheckbox = document.getElementById('estudiosPrevios');
  const descripcionEstudiosField = document.getElementById('descripcionEstudiosField');

  const medicosPorEspecialidad = {
    'Clinica General': ['Dra. Ana Ruiz', 'Dr. Fernando Díaz'],
    'Cardiologia': ['Dr. Lucas Fernández', 'Dra. Carla Méndez'],
    'Pediatria': ['Dra. Julia Torres', 'Dr. Martín Luna'],
    'Ginecologia': ['Dra. Laura Gómez', 'Dra. Sofía Pérez'],
    'Traumatologia': ['Dr. Julián Herrera', 'Dra. Emilia Reyes'],
    'Neurologia': ['Dr. Jaime Castro', 'Dra. Elena Silva']
  };

  function resetMedicoOptions() {
    medicoSelect.innerHTML = '<option value="">Selecciona primero una especialidad</option>';
    medicoSelect.disabled = true;
  }

  function populateMedicos(especialidad) {
    resetMedicoOptions();
    if (!especialidad || !medicosPorEspecialidad[especialidad]) {
      return;
    }

    medicosPorEspecialidad[especialidad].forEach(function (medico) {
      const option = document.createElement('option');
      option.value = medico;
      option.textContent = medico;
      medicoSelect.appendChild(option);
    });

    medicoSelect.disabled = false;
  }

  function togglePlataforma() {
    if (modalidadSelect.value === 'Videoconsulta') {
      plataformaField.style.display = 'block';
      plataformaField.querySelector('select').required = true;
    } else {
      plataformaField.style.display = 'none';
      plataformaField.querySelector('select').required = false;
    }
  }

  function toggleCoberturaExtras() {
    const esParticular = coberturaSelect.value === 'Particular';
    credencialField.style.display = esParticular ? 'none' : 'block';
    planField.style.display = esParticular ? 'none' : 'block';
    numeroCredencialInput.disabled = esParticular;
    planCoberturaInput.disabled = esParticular;
    numeroCredencialInput.required = !esParticular;
    planCoberturaInput.required = !esParticular;
  }

  function toggleComoNosConocio() {
    comoNosConocioField.style.display = primeraVisitaCheckbox.checked ? 'block' : 'none';
    const select = comoNosConocioField.querySelector('select');
    select.required = primeraVisitaCheckbox.checked;
  }

  function toggleDescripcionEstudios() {
    descripcionEstudiosField.style.display = estudiosPreviosCheckbox.checked ? 'block' : 'none';
    const textarea = descripcionEstudiosField.querySelector('textarea');
    textarea.required = estudiosPreviosCheckbox.checked;
  }

  especialidadSelect.addEventListener('change', function () {
    populateMedicos(especialidadSelect.value);
  });

  modalidadSelect.addEventListener('change', togglePlataforma);
  coberturaSelect.addEventListener('change', toggleCoberturaExtras);
  primeraVisitaCheckbox.addEventListener('change', toggleComoNosConocio);
  estudiosPreviosCheckbox.addEventListener('change', toggleDescripcionEstudios);

  // Inicializar estados dependientes.
  populateMedicos(especialidadSelect.value);
  togglePlataforma();
  toggleCoberturaExtras();
  toggleComoNosConocio();
  toggleDescripcionEstudios();
});
