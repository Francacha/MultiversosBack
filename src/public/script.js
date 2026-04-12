const API_BASE_URL = `${window.location.origin}/api`;

const state = {
  universos: [],
  personajes: [],
  tipos: [],
  estados: [],
  activeUniversoId: null,
};

const elements = {
  reloadButton: document.querySelector('#reloadButton'),
  clearFilterButton: document.querySelector('#clearFilterButton'),
  connectionBadge: document.querySelector('#connectionBadge'),
  lastAction: document.querySelector('#lastAction'),
  universosCount: document.querySelector('#universosCount'),
  personajesCount: document.querySelector('#personajesCount'),
  tiposCount: document.querySelector('#tiposCount'),
  estadosCount: document.querySelector('#estadosCount'),
  universosGrid: document.querySelector('#universosGrid'),
  personajesGrid: document.querySelector('#personajesGrid'),
  personajesTitle: document.querySelector('#personajesTitle'),
  activeFilterBadge: document.querySelector('#activeFilterBadge'),
  universoForm: document.querySelector('#universoForm'),
  personajeForm: document.querySelector('#personajeForm'),
  editPersonajeForm: document.querySelector('#editPersonajeForm'),
  universoSelect: document.querySelector('#universoSelect'),
  tipoSelect: document.querySelector('#tipoSelect'),
  estadoSelect: document.querySelector('#estadoSelect'),
  editPersonajeSelect: document.querySelector('#editPersonajeSelect'),
  editEstadoSelect: document.querySelector('#editEstadoSelect'),
};

const setLastAction = (message) => {
  elements.lastAction.textContent = message;
};

const setBadgeState = (message, type = '') => {
  elements.connectionBadge.textContent = message;
  elements.connectionBadge.classList.remove('is-success', 'is-error');

  if (type) {
    elements.connectionBadge.classList.add(type);
  }
};

const createEmptyState = (title, description) => `
  <article class="empty-state">
    <div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>
    </div>
  </article>
`;

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const normalizeCollection = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return [];
};

const fetchJson = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = response.headers.get('content-type') || '';
  const body = contentType.includes('application/json')
    ? await response.json()
    : { raw: await response.text() };

  if (!response.ok) {
    throw new Error(body?.error || body?.message || 'No se pudo completar la solicitud.');
  }

  return body;
};

const getFilteredPersonajes = () => {
  if (!state.activeUniversoId) {
    return state.personajes;
  }

  return state.personajes.filter(
    (personaje) => personaje.universo_id === state.activeUniversoId
  );
};

const renderStats = () => {
  elements.universosCount.textContent = state.universos.length;
  elements.personajesCount.textContent = state.personajes.length;
  elements.tiposCount.textContent = state.tipos.length;
  elements.estadosCount.textContent = state.estados.length;
};

const renderUniversos = () => {
  if (!state.universos.length) {
    elements.universosGrid.innerHTML = createEmptyState(
      'Sin universos',
      'Cuando cargues o crees universos, van a aparecer aca con su imagen tomada por URL.'
    );
    return;
  }

  elements.universosGrid.innerHTML = state.universos
    .map((universo) => {
      const isActive = universo.id === state.activeUniversoId;
      const style = universo.imagen
        ? `style="--card-image: linear-gradient(180deg, rgba(6, 10, 19, 0.06), rgba(6, 10, 19, 0.82)), url('${escapeHtml(universo.imagen)}');"`
        : '';

      return `
        <article class="universo-card ${isActive ? 'is-active' : ''}" data-universo-id="${escapeHtml(universo.id)}" ${style}>
          <div class="universo-card__content">
            <span class="tag">${escapeHtml(universo.categoria || 'Sin categoria')}</span>
            <h3>${escapeHtml(universo.nombre)}</h3>
            <p>${escapeHtml(universo.descripcion || 'Sin descripcion disponible.')}</p>
            <div class="universo-card__meta">
              <span class="tag">${escapeHtml(universo.id.slice(0, 8))}</span>
              <span>${isActive ? 'Filtro activo' : 'Ver personajes'}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
};

const renderPersonajes = () => {
  const personajes = getFilteredPersonajes();
  const universoActivo = state.universos.find(
    (universo) => universo.id === state.activeUniversoId
  );

  if (universoActivo) {
    elements.personajesTitle.textContent = `Personajes de ${universoActivo.nombre}`;
    elements.activeFilterBadge.classList.remove('is-hidden');
    elements.activeFilterBadge.textContent = `Filtro: ${universoActivo.nombre}`;
  } else {
    elements.personajesTitle.textContent = 'Personajes del multiverso';
    elements.activeFilterBadge.classList.add('is-hidden');
  }

  if (!personajes.length) {
    elements.personajesGrid.innerHTML = createEmptyState(
      'Sin personajes',
      universoActivo
        ? 'Ese universo todavia no tiene personajes visibles en la API.'
        : 'Cuando la API devuelva personajes, se van a renderizar aca automaticamente.'
    );
    return;
  }

  elements.personajesGrid.innerHTML = personajes
    .map((personaje) => {
      const media = personaje.imagen
        ? `<img src="${escapeHtml(personaje.imagen)}" alt="${escapeHtml(personaje.nombre)}" loading="lazy" referrerpolicy="no-referrer" />`
        : `<div class="personaje-card__placeholder">${escapeHtml(personaje.nombre.charAt(0).toUpperCase())}</div>`;

      return `
        <article class="personaje-card">
          <div class="personaje-card__media">
            ${media}
          </div>
          <div class="personaje-card__body">
            <div class="personaje-card__meta">
              <span class="tag">${escapeHtml(personaje.nombre_universo || 'Universo')}</span>
              <span class="tag level-badge">Nivel ${escapeHtml(personaje.nivel ?? '?')}</span>
            </div>
            <div>
              <h3>${escapeHtml(personaje.nombre)}</h3>
              <p class="personaje-card__description">${escapeHtml(personaje.descripcion || 'Sin descripcion disponible.')}</p>
            </div>
            <div class="personaje-card__footer">
              <span>${escapeHtml(personaje.nombre_tipo || 'Sin tipo')}</span>
              <span>${escapeHtml(personaje.nombre_estado || 'Sin estado')}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
};

const populateSelect = (select, items, labelKey = 'nombre') => {
  const firstOption = select.querySelector('option')?.outerHTML || '<option value="">Seleccionar</option>';
  const options = items
    .map(
      (item) =>
        `<option value="${escapeHtml(item.id)}">${escapeHtml(item[labelKey])}</option>`
    )
    .join('');

  select.innerHTML = `${firstOption}${options}`;
};

const populateEditPersonajeForm = (personajeId) => {
  const personaje = state.personajes.find((item) => item.id === personajeId);
  if (!personaje || !elements.editPersonajeForm) {
    return;
  }

  elements.editEstadoSelect.value = personaje.estado_id || '';
  elements.editPersonajeForm.elements.nivel.value = personaje.nivel ?? '';
  elements.editPersonajeForm.elements.imagen.value = personaje.imagen || '';
};

const renderAll = () => {
  renderStats();
  renderUniversos();
  renderPersonajes();
  populateSelect(elements.universoSelect, state.universos);
  populateSelect(elements.tipoSelect, state.tipos);
  populateSelect(elements.estadoSelect, state.estados);
  populateSelect(elements.editEstadoSelect, state.estados);
  populateSelect(elements.editPersonajeSelect, state.personajes);

  if (elements.editPersonajeSelect.value) {
    populateEditPersonajeForm(elements.editPersonajeSelect.value);
  }
};

const loadDashboard = async () => {
  elements.reloadButton.disabled = true;
  setLastAction('Cargando informacion del multiverso...');

  try {
    const [universos, personajes, tipos, estados] = await Promise.all([
      fetchJson('/universos'),
      fetchJson('/personajes'),
      fetchJson('/tipos'),
      fetchJson('/estados'),
    ]);

    state.universos = normalizeCollection(universos);
    state.personajes = normalizeCollection(personajes);
    state.tipos = normalizeCollection(tipos);
    state.estados = normalizeCollection(estados);

    if (state.activeUniversoId) {
      const stillExists = state.universos.some(
        (universo) => universo.id === state.activeUniversoId
      );
      if (!stillExists) {
        state.activeUniversoId = null;
      }
    }

    renderAll();
    setBadgeState('API lista', 'is-success');
    setLastAction('Panel actualizado correctamente.');
  } catch (error) {
    setBadgeState('Error de conexion', 'is-error');
    setLastAction(error.message || 'No se pudo cargar el panel.');
  } finally {
    elements.reloadButton.disabled = false;
  }
};

const buildPayload = (form) => {
  const formData = new FormData(form);
  const payload = {};

  for (const [key, value] of formData.entries()) {
    const trimmed = String(value).trim();
    if (!trimmed) {
      continue;
    }

    payload[key] = key === 'nivel' ? Number(trimmed) : trimmed;
  }

  return payload;
};

const submitForm = async ({ form, endpoint, buttonText, successMessage }) => {
  const submitButton = form.querySelector('button[type="submit"]');
  const payload = buildPayload(form);

  submitButton.disabled = true;
  submitButton.textContent = 'Enviando...';

  try {
    const body = await fetchJson(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    form.reset();
    setLastAction(body.message || successMessage);
    await loadDashboard();
  } catch (error) {
    setBadgeState('Accion fallida', 'is-error');
    setLastAction(error.message || 'No se pudo guardar.');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = buttonText;
  }
};

const submitEditPersonajeForm = async () => {
  const submitButton = elements.editPersonajeForm.querySelector('button[type="submit"]');
  const personajeId = elements.editPersonajeSelect.value;

  if (!personajeId) {
    setBadgeState('Accion fallida', 'is-error');
    setLastAction('Selecciona un personaje para editar.');
    return;
  }

  const payload = buildPayload(elements.editPersonajeForm);
  delete payload.personaje_id;

  submitButton.disabled = true;
  submitButton.textContent = 'Guardando...';

  try {
    const body = await fetchJson(`/personajes/${personajeId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });

    setBadgeState('Cambios guardados', 'is-success');
    setLastAction(body.message || 'Personaje actualizado correctamente.');
    await loadDashboard();
    elements.editPersonajeSelect.value = personajeId;
    populateEditPersonajeForm(personajeId);
  } catch (error) {
    setBadgeState('Accion fallida', 'is-error');
    setLastAction(error.message || 'No se pudo actualizar el personaje.');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Guardar cambios';
  }
};

const toggleUniversoFilter = (universoId) => {
  state.activeUniversoId =
    state.activeUniversoId === universoId ? null : universoId;
  renderUniversos();
  renderPersonajes();
};
elements.reloadButton.addEventListener('click', loadDashboard);
elements.clearFilterButton.addEventListener('click', () => {
  state.activeUniversoId = null;
  renderUniversos();
  renderPersonajes();
  setLastAction('Filtro de universo limpiado.');
});

elements.universosGrid.addEventListener('click', (event) => {
  const card = event.target.closest('[data-universo-id]');
  if (!card) {
    return;
  }

  toggleUniversoFilter(card.dataset.universoId);
});

elements.universoForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await submitForm({
    form: elements.universoForm,
    endpoint: '/universos',
    buttonText: 'Crear universo',
    successMessage: 'Universo creado correctamente.',
  });
});

elements.personajeForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await submitForm({
    form: elements.personajeForm,
    endpoint: '/personajes',
    buttonText: 'Crear personaje',
    successMessage: 'Personaje creado correctamente.',
  });
});

elements.editPersonajeSelect.addEventListener('change', (event) => {
  populateEditPersonajeForm(event.target.value);
});

elements.editPersonajeForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await submitEditPersonajeForm();
});

loadDashboard();
