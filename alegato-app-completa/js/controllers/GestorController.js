const GestorController = {
  obtenerEstadisticas() {
    const denuncias = DenunciaService.getAll();
    return {
      total: denuncias.length,
      pendientes: denuncias.filter(d => d.estado === 'Denuncia recibida').length,
      enGestion: denuncias.filter(d => d.estado.includes('gestión') || d.estado.includes('Validado')).length,
      cerrados: denuncias.filter(d => d.estado === 'Cerrado').length
    };
  },

  listarDenunciasPendientes() {
    return DenunciaService.getAll().filter(d => d.estado === 'Denuncia recibida');
  },

  listarCasosActivos() {
    return DenunciaService.getAll().filter(d => 
      d.estado !== 'Denuncia recibida' && 
      d.estado !== 'Cerrado' && 
      d.estado !== 'No competente'
    );
  },

  validarCaso(id, estadoValidacion, observaciones) {
    if (!estadoValidacion) {
      return { success: false, message: 'Debes seleccionar un estado de validación.' };
    }
    const result = DenunciaService.actualizar(id, {
      estado: estadoValidacion,
      observaciones: observaciones
    });
    if (result.success) {
      return { success: true, message: 'Caso validado correctamente.' };
    }
    return { success: false, message: 'Error al validar el caso.' };
  },

  clasificarCaso(id, prioridad, autoridad, observaciones) {
    if (!prioridad) {
      return { success: false, message: 'Debes seleccionar una prioridad.' };
    }
    const result = DenunciaService.actualizar(id, {
      prioridad: prioridad,
      autoridadCompetente: autoridad,
      observaciones: observaciones,
      estado: 'En gestión jurídica'
    });
    if (result.success) {
      return { success: true, message: 'Caso clasificado correctamente.' };
    }
    return { success: false, message: 'Error al clasificar el caso.' };
  },

  registrarActuacion(id, tipo, descripcion, nuevoEstado) {
    if (!tipo || !descripcion) {
      return { success: false, message: 'Debes completar tipo y descripción de la actuación.' };
    }
    const denuncias = DenunciaService.getAll();
    const caso = denuncias.find(d => d.id === id);
    if (!caso) {
      return { success: false, message: 'Caso no encontrado.' };
    }
    const actuacion = {
      fecha: Utils.hoyISO(),
      tipo: tipo,
      descripcion: descripcion
    };
    caso.actuaciones = caso.actuaciones || [];
    caso.actuaciones.push(actuacion);
    if (nuevoEstado) {
      caso.estado = nuevoEstado;
    }
    DenunciaService.saveAll(denuncias);
    return { success: true, message: 'Actuación registrada correctamente.' };
  }
};
