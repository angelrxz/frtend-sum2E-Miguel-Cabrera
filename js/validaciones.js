document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.turno-form');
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

  const nombreInput = document.getElementById('nombre');
  const apellidoInput = document.getElementById('apellido');
  const dniInput = document.getElementById('dni');
  const emailInput = document.getElementById('email');
  const telefonoInput = document.getElementById('telefono');
  const fechaNacimientoInput = document.getElementById('fechaNacimiento');
  const generoSelect = document.getElementById('genero');
  const tipoConsultaSelect = document.getElementById('tipoConsulta');
  const fechaTurnoInput = document.getElementById('fechaTurno');
  const horaTurnoInput = document.getElementById('horaTurno');
  const plataformaSelect = document.getElementById('plataforma');
  const comoNosConocioSelect = document.getElementById('comoNosConocio');
  const motivoConsultaInput = document.getElementById('motivoConsulta');
  const descripcionEstudiosInput = document.getElementById('descripcionEstudios');

  const medicosPorEspecialidad = {
    clinica: ['Dr. Gomez, Carlos', 'Dra. Lopez, Maria'],
    cardiologia: ['Dr. Perez, Juan', 'Dra. Torres, Ana'],
    pediatria: ['Dra. Diaz, Laura', 'Dr. Soto, Pablo'],
    ginecologia: ['Dra. Romero, Valeria', 'Dra. Castro, Elena'],
    traumatologia: ['Dr. Ramos, Sergio', 'Dr. Herrera, Diego'],
    neurologia: ['Dr. Molina, Andres', 'Dra. Vargas, Cecilia']
  };

  const confirmationContainer = document.createElement('div');
  confirmationContainer.className = 'confirmacion-turno';
  form.parentNode.insertBefore(confirmationContainer, form);

  function getOptionText(select) {
    return select.options[select.selectedIndex]?.textContent || '';
  }

  function clearValidation(element) {
    element.classList.remove('campo-error', 'campo-ok');
    const message = element.parentNode.querySelector('.mensaje-error');
    if (message) {
      message.remove();
    }
  }

  function setValidation(element, valid, message) {
    clearValidation(element);
    if (valid) {
      element.classList.add('campo-ok');
      return true;
    }
    element.classList.add('campo-error');
    const errorMessage = document.createElement('p');
    errorMessage.className = 'mensaje-error';
    errorMessage.textContent = message;
    element.parentNode.appendChild(errorMessage);
    return false;
  }

  function getDateFromInput(dateValue) {
    if (!dateValue) {
      return null;
    }
    const parts = dateValue.split('-');
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function validateTextWithPattern(input, pattern, emptyMessage, invalidMessage) {
    const value = input.value.trim();
    if (!value) {
      return setValidation(input, false, emptyMessage);
    }
    if (!pattern.test(value)) {
      return setValidation(input, false, invalidMessage);
    }
    return setValidation(input, true);
  }

  function validateNombre() {
    return validateTextWithPattern(
      nombreInput,
      /^[a-zA-ZÁÉÍÓÚÜÑáéíóúüñ\s]+$/,
      'El nombre es obligatorio.',
      'El nombre solo puede contener letras y espacios.'
    );
  }

  function validateApellido() {
    return validateTextWithPattern(
      apellidoInput,
      /^[a-zA-ZÁÉÍÓÚÜÑáéíóúüñ\s]+$/,
      'El apellido es obligatorio.',
      'El apellido solo puede contener letras y espacios.'
    );
  }

  function validateDNI() {
    const value = dniInput.value.trim();
    if (!value) {
      return setValidation(dniInput, false, 'El DNI es obligatorio.');
    }
    if (!/^\d{7,8}$/.test(value)) {
      return setValidation(dniInput, false, 'El DNI debe tener entre 7 y 8 dígitos.');
    }
    return setValidation(dniInput, true);
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return setValidation(emailInput, false, 'El correo electrónico es obligatorio.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return setValidation(emailInput, false, 'Ingrese un correo electrónico válido.');
    }
    return setValidation(emailInput, true);
  }

  function validateTelefono() {
    const value = telefonoInput.value.trim();
    if (!value) {
      return setValidation(telefonoInput, false, 'El teléfono es obligatorio.');
    }
    const digits = value.replace(/[^0-9]/g, '');
    if (digits.length < 8 || !/^[+\d][\d\s-]+$/.test(value)) {
      return setValidation(telefonoInput, false, 'Ingrese un teléfono válido con al menos 8 dígitos.');
    }
    return setValidation(telefonoInput, true);
  }

  function validateFechaNacimiento() {
    const value = fechaNacimientoInput.value;
    if (!value) {
      return setValidation(fechaNacimientoInput, false, 'La fecha de nacimiento es obligatoria.');
    }
    const birthDate = getDateFromInput(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!birthDate || birthDate > today) {
      return setValidation(fechaNacimientoInput, false, 'La fecha no puede ser futura.');
    }
    const age = today.getFullYear() - birthDate.getFullYear() - (today < new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate()) ? 1 : 0);
    if (age < 0 || age > 120) {
      return setValidation(fechaNacimientoInput, false, 'La edad debe estar entre 0 y 120 años.');
    }
    return setValidation(fechaNacimientoInput, true);
  }

  function validateEspecialidad() {
    if (!especialidadSelect.value) {
      return setValidation(especialidadSelect, false, 'Debes seleccionar una especialidad.');
    }
    return setValidation(especialidadSelect, true);
  }

  function validateMedico() {
    if (medicoSelect.disabled || !especialidadSelect.value) {
      return true;
    }
    if (!medicoSelect.value) {
      return setValidation(medicoSelect, false, 'Debes seleccionar un médico.');
    }
    return setValidation(medicoSelect, true);
  }

  function validateTipoConsulta() {
    if (!tipoConsultaSelect.value) {
      return setValidation(tipoConsultaSelect, false, 'Selecciona el tipo de consulta.');
    }
    return setValidation(tipoConsultaSelect, true);
  }

  function validateFechaTurno() {
    const value = fechaTurnoInput.value;
    const horaValue = horaTurnoInput.value;
    if (!value) {
      return setValidation(fechaTurnoInput, false, 'La fecha del turno es obligatoria.');
    }
    const selectedDate = getDateFromInput(value);
    if (!selectedDate) {
      return setValidation(fechaTurnoInput, false, 'Fecha inválida.');
    }
    const day = selectedDate.getDay();
    if (day === 0 || day === 6) {
      return setValidation(fechaTurnoInput, false, 'El turno debe ser en un día hábil (lunes a viernes).');
    }
    const now = new Date();
    if (horaValue) {
      const [hours, minutes] = horaValue.split(':').map(Number);
      selectedDate.setHours(hours, minutes, 0, 0);
      const diffMs = selectedDate - now;
      if (diffMs < 24 * 60 * 60 * 1000) {
        return setValidation(fechaTurnoInput, false, 'El turno debe solicitarse con al menos 24 horas de anticipación.');
      }
    } else if (selectedDate <= now) {
      return setValidation(fechaTurnoInput, false, 'La fecha del turno no puede ser pasada.');
    }
    return setValidation(fechaTurnoInput, true);
  }

  function validateHoraTurno() {
    const value = horaTurnoInput.value;
    if (!value) {
      return setValidation(horaTurnoInput, false, 'La hora del turno es obligatoria.');
    }
    const [hours, minutes] = value.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes;
    if (totalMinutes < 8 * 60 || totalMinutes > 20 * 60) {
      return setValidation(horaTurnoInput, false, 'La hora debe estar entre 08:00 y 20:00.');
    }
    return setValidation(horaTurnoInput, true);
  }

  function validateModalidad() {
    if (!modalidadSelect.value) {
      return setValidation(modalidadSelect, false, 'Selecciona la modalidad.');
    }
    return setValidation(modalidadSelect, true);
  }

  function validatePlataforma() {
    if (modalidadSelect.value !== 'Videoconsulta') {
      clearValidation(plataformaSelect);
      return true;
    }
    if (!plataformaSelect.value) {
      return setValidation(plataformaSelect, false, 'Selecciona la plataforma preferida.');
    }
    return setValidation(plataformaSelect, true);
  }

  function validateCobertura() {
    if (!coberturaSelect.value) {
      return setValidation(coberturaSelect, false, 'Selecciona una cobertura.');
    }
    return setValidation(coberturaSelect, true);
  }

  function validateNumeroCredencial() {
    if (coberturaSelect.value === 'Particular') {
      clearValidation(numeroCredencialInput);
      return true;
    }
    const value = numeroCredencialInput.value.trim();
    if (!value) {
      return setValidation(numeroCredencialInput, false, 'Ingresa el número de credencial.');
    }
    if (!/^[a-zA-Z0-9]{5,}$/.test(value)) {
      return setValidation(numeroCredencialInput, false, 'La credencial debe tener al menos 5 caracteres alfanuméricos.');
    }
    return setValidation(numeroCredencialInput, true);
  }

  function validatePlanCobertura() {
    if (coberturaSelect.value === 'Particular') {
      clearValidation(planCoberturaInput);
      return true;
    }
    const value = planCoberturaInput.value.trim();
    if (!value) {
      return setValidation(planCoberturaInput, false, 'Ingresa el plan de la cobertura.');
    }
    return setValidation(planCoberturaInput, true);
  }

  function validateComoNosConocio() {
    if (!primeraVisitaCheckbox.checked) {
      clearValidation(comoNosConocioSelect);
      return true;
    }
    if (!comoNosConocioSelect.value) {
      return setValidation(comoNosConocioSelect, false, 'Selecciona cómo nos conoció.');
    }
    return setValidation(comoNosConocioSelect, true);
  }

  function validateMotivoConsulta() {
    const value = motivoConsultaInput.value.trim();
    if (!value) {
      return setValidation(motivoConsultaInput, false, 'El motivo de la consulta es obligatorio.');
    }
    if (value.length < 20) {
      return setValidation(motivoConsultaInput, false, 'Describe el motivo con al menos 20 caracteres.');
    }
    return setValidation(motivoConsultaInput, true);
  }

  function validateDescripcionEstudios() {
    if (!estudiosPreviosCheckbox.checked) {
      clearValidation(descripcionEstudiosInput);
      return true;
    }
    const value = descripcionEstudiosInput.value.trim();
    if (!value) {
      return setValidation(descripcionEstudiosInput, false, 'Describe los estudios previos.');
    }
    if (value.length < 20) {
      return setValidation(descripcionEstudiosInput, false, 'La descripción debe tener al menos 20 caracteres.');
    }
    return setValidation(descripcionEstudiosInput, true);
  }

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
      plataformaSelect.required = true;
    } else {
      plataformaField.style.display = 'none';
      plataformaSelect.required = false;
      plataformaSelect.value = '';
      clearValidation(plataformaSelect);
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
    if (esParticular) {
      numeroCredencialInput.value = '';
      planCoberturaInput.value = '';
      clearValidation(numeroCredencialInput);
      clearValidation(planCoberturaInput);
    }
  }

  function toggleComoNosConocio() {
    if (primeraVisitaCheckbox.checked) {
      comoNosConocioField.style.display = 'block';
      comoNosConocioSelect.required = true;
    } else {
      comoNosConocioField.style.display = 'none';
      comoNosConocioSelect.required = false;
      comoNosConocioSelect.value = '';
      clearValidation(comoNosConocioSelect);
    }
  }

  function toggleDescripcionEstudios() {
    if (estudiosPreviosCheckbox.checked) {
      descripcionEstudiosField.style.display = 'block';
      descripcionEstudiosInput.required = true;
    } else {
      descripcionEstudiosField.style.display = 'none';
      descripcionEstudiosInput.required = false;
      descripcionEstudiosInput.value = '';
      clearValidation(descripcionEstudiosInput);
    }
  }

  function formatDisplayDate(dateString) {
    const date = getDateFromInput(dateString);
    if (!date) return dateString;
    return date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function showConfirmation(data) {
    confirmationContainer.innerHTML = `
      <h2>Turno confirmado</h2>
      <p><strong>Paciente:</strong> ${data.nombre} ${data.apellido}</p>
      <p><strong>Especialidad:</strong> ${data.especialidad}</p>
      <p><strong>Fecha:</strong> ${data.fecha}</p>
      <p><strong>Hora:</strong> ${data.hora}</p>
      <p><strong>Número de turno:</strong> ${data.numeroTurno}</p>
    `;
  }

  function validateForm() {
    form.querySelectorAll('.campo-error, .campo-ok').forEach((element) => {
      element.classList.remove('campo-error', 'campo-ok');
    });
    confirmationContainer.innerHTML = '';

    const isValid = [
      validateNombre(),
      validateApellido(),
      validateDNI(),
      validateEmail(),
      validateTelefono(),
      validateFechaNacimiento(),
      validateEspecialidad(),
      validateMedico(),
      validateTipoConsulta(),
      validateFechaTurno(),
      validateHoraTurno(),
      validateModalidad(),
      validatePlataforma(),
      validateCobertura(),
      validateNumeroCredencial(),
      validatePlanCobertura(),
      validateComoNosConocio(),
      validateMotivoConsulta(),
      validateDescripcionEstudios()
    ].every(Boolean);

    if (!isValid) {
      const firstError = form.querySelector('.campo-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return false;
    }

    const turnoId = 'TURN-' + String(Math.floor(Math.random() * 90000 + 10000));
    showConfirmation({
      nombre: nombreInput.value.trim(),
      apellido: apellidoInput.value.trim(),
      especialidad: getOptionText(especialidadSelect),
      fecha: formatDisplayDate(fechaTurnoInput.value),
      hora: horaTurnoInput.value,
      numeroTurno: turnoId
    });

    form.reset();
    resetMedicoOptions();
    togglePlataforma();
    toggleCoberturaExtras();
    toggleComoNosConocio();
    toggleDescripcionEstudios();
    return true;
  }

  especialidadSelect.addEventListener('change', function () {
    populateMedicos(especialidadSelect.value);
  });

  modalidadSelect.addEventListener('change', togglePlataforma);
  coberturaSelect.addEventListener('change', toggleCoberturaExtras);
  primeraVisitaCheckbox.addEventListener('change', toggleComoNosConocio);
  estudiosPreviosCheckbox.addEventListener('change', toggleDescripcionEstudios);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    validateForm();
  });

  form.addEventListener('reset', function () {
    setTimeout(() => {
      form.querySelectorAll('.campo-error, .campo-ok').forEach(clearValidation);
      confirmationContainer.innerHTML = '';
      resetMedicoOptions();
      togglePlataforma();
      toggleCoberturaExtras();
      toggleComoNosConocio();
      toggleDescripcionEstudios();
    }, 0);
  });

  populateMedicos(especialidadSelect.value);
  togglePlataforma();
  toggleCoberturaExtras();
  toggleComoNosConocio();
  toggleDescripcionEstudios();
});
