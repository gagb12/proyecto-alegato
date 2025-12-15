const AdminController = {
  obtenerEstadisticas() {
    const usuarios = AuthService.getUsuarios();
    const denuncias = DenunciaService.getAll();
    const departamentos = new Set(denuncias.map(d => d.departamento));
    return {
      totalUsuarios: usuarios.length,
      totalDenuncias: denuncias.length,
      casosCerrados: denuncias.filter(d => d.estado === 'Cerrado').length,
      departamentosActivos: departamentos.size
    };
  },

  generarReportes() {
    const denuncias = DenunciaService.getAll();

    // Por tipo
    const porTipo = {};
    denuncias.forEach(d => {
      porTipo[d.tipoCaso] = (porTipo[d.tipoCaso] || 0) + 1;
    });

    // Por departamento
    const porDepartamento = {};
    denuncias.forEach(d => {
      porDepartamento[d.departamento] = (porDepartamento[d.departamento] || 0) + 1;
    });

    // Por estado
    const porEstado = {};
    denuncias.forEach(d => {
      porEstado[d.estado] = (porEstado[d.estado] || 0) + 1;
    });

    // Por prioridad
    const porPrioridad = {};
    denuncias.forEach(d => {
      porPrioridad[d.prioridad] = (porPrioridad[d.prioridad] || 0) + 1;
    });

    // Más frecuentes
    const tipoMasFrecuente = Object.keys(porTipo).reduce((a, b) => porTipo[a] > porTipo[b] ? a : b, 'N/A');
    const departamentoMasDenuncias = Object.keys(porDepartamento).reduce((a, b) => porDepartamento[a] > porDepartamento[b] ? a : b, 'N/A');

    return {
      total: denuncias.length,
      porTipo,
      porDepartamento,
      porEstado,
      porPrioridad,
      tipoMasFrecuente,
      departamentoMasDenuncias,
      casosCerrados: denuncias.filter(d => d.estado === 'Cerrado').length
    };
  }
};
