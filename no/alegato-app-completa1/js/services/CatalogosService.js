const CatalogosService = {
  departamentos: [
    { codigo: 'AMA', nombre: 'Amazonas' },
    { codigo: 'ANT', nombre: 'Antioquia' },
    { codigo: 'ARA', nombre: 'Arauca' },
    { codigo: 'ATL', nombre: 'Atlántico' },
    { codigo: 'BOL', nombre: 'Bolívar' },
    { codigo: 'BOY', nombre: 'Boyacá' },
    { codigo: 'CAL', nombre: 'Caldas' },
    { codigo: 'CAQ', nombre: 'Caquetá' },
    { codigo: 'CAS', nombre: 'Casanare' },
    { codigo: 'CAU', nombre: 'Cauca' },
    { codigo: 'CES', nombre: 'Cesar' },
    { codigo: 'CHO', nombre: 'Chocó' },
    { codigo: 'COR', nombre: 'Córdoba' },
    { codigo: 'CUN', nombre: 'Cundinamarca' },
    { codigo: 'GUA', nombre: 'Guainía' },
    { codigo: 'GUV', nombre: 'Guaviare' },
    { codigo: 'HUI', nombre: 'Huila' },
    { codigo: 'LAG', nombre: 'La Guajira' },
    { codigo: 'MAG', nombre: 'Magdalena' },
    { codigo: 'MET', nombre: 'Meta' },
    { codigo: 'NAR', nombre: 'Nariño' },
    { codigo: 'NSA', nombre: 'Norte de Santander' },
    { codigo: 'PUT', nombre: 'Putumayo' },
    { codigo: 'QUI', nombre: 'Quindío' },
    { codigo: 'RIS', nombre: 'Risaralda' },
    { codigo: 'SAP', nombre: 'San Andrés y Providencia' },
    { codigo: 'SAN', nombre: 'Santander' },
    { codigo: 'SUC', nombre: 'Sucre' },
    { codigo: 'TOL', nombre: 'Tolima' },
    { codigo: 'VAC', nombre: 'Valle del Cauca' },
    { codigo: 'VAU', nombre: 'Vaupés' },
    { codigo: 'VID', nombre: 'Vichada' },
    { codigo: 'BOG', nombre: 'Bogotá D.C.' }
  ],

  tiposCaso: [
    { id: 'maltrato', nombre: 'Maltrato animal' },
    { id: 'abandono', nombre: 'Abandono' },
    { id: 'negligencia', nombre: 'Negligencia' },
    { id: 'fauna', nombre: 'Fauna silvestre' },
    { id: 'conflictos', nombre: 'Conflictos comunitarios' },
    { id: 'otros', nombre: 'Otros' }
  ],

  cargarDepartamentos(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;
    this.departamentos.forEach(dep => {
      const opt = document.createElement('option');
      opt.value = dep.codigo;
      opt.textContent = dep.nombre;
      select.appendChild(opt);
    });
  },

  cargarTiposCaso(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;
    this.tiposCaso.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.nombre;
      select.appendChild(opt);
    });
  }
};
