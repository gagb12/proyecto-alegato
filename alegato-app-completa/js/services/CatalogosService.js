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

  municipios: {"AMA": ["Leticia", "Puerto Nariño"], "ANT": ["Medellín", "Bello", "Itagüí", "Envigado", "Apartadó", "Turbo", "Rionegro", "Caucasia", "Sabaneta", "La Estrella"], "ARA": ["Arauca", "Arauquita", "Cravo Norte", "Fortul", "Puerto Rondón", "Saravena", "Tame"], "ATL": ["Barranquilla", "Soledad", "Malambo", "Sabanalarga", "Puerto Colombia", "Galapa", "Baranoa"], "BOL": ["Cartagena", "Magangué", "Turbaco", "Arjona", "El Carmen de Bolívar", "Mompós", "Sincelejo"], "BOY": ["Tunja", "Duitama", "Sogamoso", "Chiquinquirá", "Paipa", "Villa de Leyva", "Moniquirá"], "CAL": ["Manizales", "Villamaría", "Chinchiná", "La Dorada", "Riosucio", "Anserma"], "CAQ": ["Florencia", "Puerto Rico", "San Vicente del Caguán", "El Doncello", "Belén de los Andaquíes"], "CAS": ["Yopal", "Aguazul", "Villanueva", "Monterrey", "Tauramena", "Paz de Ariporo"], "CAU": ["Popayán", "Santander de Quilichao", "Puerto Tejada", "Patía", "Guapi", "Piendamó"], "CES": ["Valledupar", "Aguachica", "Bosconia", "Codazzi", "La Paz", "Curumaní"], "CHO": ["Quibdó", "Istmina", "Condoto", "Tadó", "Acandí", "Bahía Solano"], "COR": ["Montería", "Cereté", "Lorica", "Sahagún", "Planeta Rica", "Montelíbano"], "CUN": ["Soacha", "Fusagasugá", "Facatativá", "Zipaquirá", "Chía", "Mosquera", "Madrid", "Funza", "Cajicá", "Girardot"], "GUA": ["Inírida"], "GUV": ["San José del Guaviare", "Calamar", "El Retorno", "Miraflores"], "HUI": ["Neiva", "Pitalito", "Garzón", "La Plata", "Campoalegre"], "LAG": ["Riohacha", "Maicao", "Uribia", "Manaure", "Fonseca"], "MAG": ["Santa Marta", "Ciénaga", "Fundación", "Plato", "El Banco"], "MET": ["Villavicencio", "Acacías", "Granada", "Puerto López", "San Martín"], "NAR": ["Pasto", "Tumaco", "Ipiales", "Túquerres", "Samaniego"], "NSA": ["Cúcuta", "Ocaña", "Villa del Rosario", "Los Patios", "Pamplona"], "PUT": ["Mocoa", "Puerto Asís", "Orito", "Valle del Guamuez", "San Miguel"], "QUI": ["Armenia", "Calarcá", "La Tebaida", "Montenegro", "Quimbaya"], "RIS": ["Pereira", "Dosquebradas", "Santa Rosa de Cabal", "La Virginia", "Marsella"], "SAP": ["San Andrés", "Providencia"], "SAN": ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja", "San Gil"], "SUC": ["Sincelejo", "Corozal", "Sampués", "Tolú", "Majagual"], "TOL": ["Ibagué", "Espinal", "Melgar", "Honda", "Líbano"], "VAC": ["Cali", "Palmira", "Buenaventura", "Tuluá", "Cartago", "Buga", "Jamundí", "Yumbo"], "VAU": ["Mitú", "Carurú", "Taraira"], "VID": ["Puerto Carreño", "La Primavera", "Santa Rosalía", "Cumaribo"], "BOG": ["Bogotá D.C."]},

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
    select.innerHTML = '<option value="">Seleccionar...</option>';
    this.departamentos.forEach(dep => {
      const opt = document.createElement('option');
      opt.value = dep.codigo;
      opt.textContent = dep.nombre;
      select.appendChild(opt);
    });
  },

  cargarMunicipios(codigoDepartamento, selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;
    select.innerHTML = '<option value="">Seleccionar...</option>';
    const municipios = this.municipios[codigoDepartamento] || [];
    municipios.forEach(mun => {
      const opt = document.createElement('option');
      opt.value = mun;
      opt.textContent = mun;
      select.appendChild(opt);
    });
  },

  cargarTiposCaso(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;
    select.innerHTML = '<option value="">Seleccionar...</option>';
    this.tiposCaso.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.nombre;
      select.appendChild(opt);
    });
  }
};
