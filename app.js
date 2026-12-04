document.addEventListener('DOMContentLoaded', () => {
  const WA_NUMBER = '5216291711138';
  const TARGET_EMAIL = 'juliocastro@gmail.com';
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const tabBtns = document.querySelectorAll('.tab-pill');
  const srvCards = document.querySelectorAll('.srv-bubble');
  const srvActions = document.querySelectorAll('.srv-btn');
  const serviceSelect = document.getElementById('clientService');
  const form = document.getElementById('soffContactForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  const statusMsg = document.getElementById('statusMsg');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      srvCards.forEach(card => {
        const cats = card.dataset.cat || '';
        card.style.display = (filter === 'all' || cats.includes(filter)) ? 'flex' : 'none';
      });
    });
  });

  srvActions.forEach(link => {
    link.addEventListener('click', () => {
      if (serviceSelect && link.dataset.service) serviceSelect.value = link.dataset.service;
    });
  });

  function getFormData() {
    return {
      nombre: document.getElementById('clientName').value.trim(),
      negocio: document.getElementById('clientBusiness').value.trim(),
      correo: document.getElementById('clientEmail').value.trim(),
      telefono: document.getElementById('clientPhone').value.trim(),
      servicio: serviceSelect.value,
      mensaje: document.getElementById('clientMessage').value.trim()
    };
  }

  function buildMessage(data) {
    return [
      'Hola SoffCreative, solicito información:',
      `• Nombre: ${data.nombre || 'No especificado'}`,
      `• Empresa/Marca: ${data.negocio || 'No especificado'}`,
      `• Correo: ${data.correo || 'No especificado'}`,
      `• Teléfono/WA: ${data.telefono || 'No especificado'}`,
      `• Servicio: ${data.servicio}`,
      `• Mensaje: ${data.mensaje || 'Sin mensaje'}`
    ].join('\n');
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getFormData();
      if (!data.nombre || !data.correo || !data.mensaje) {
        statusMsg.textContent = 'Completa tu nombre, correo y mensaje para continuar.';
        return;
      }
      statusMsg.textContent = 'Abriendo WhatsApp (629 171 1138)...';
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage(data))}`, '_blank', 'noopener');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const data = getFormData();
      if (!data.nombre || !data.correo || !data.mensaje) {
        statusMsg.textContent = 'Completa tu nombre, correo y mensaje antes de enviar por correo.';
        return;
      }
      const subject = `SoffCreative - ${data.servicio} (${data.nombre})`;
      statusMsg.textContent = `Abriendo correo hacia ${TARGET_EMAIL}...`;
      window.location.href = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage(data))}`;
    });
  }
});
