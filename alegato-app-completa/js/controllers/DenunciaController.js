const DenunciaController = {
  crearDenuncia(data) {
    const user = AuthService.getCurrentUser();
    if (!user || user.rol !== 'denunciante') {
      return { success: false, message: 'Debes iniciar sesión como denunciante para registrar una denuncia.' };
    }
    if (!data.tipoCaso || !data.relato || !data.fechaHechos || !data.departamento || !data.ciudad || !data.pruebas) {
      return { success: false, message: 'Por favor completa todos los campos obligatorios.' };
    }
    const d = DenunciaService.crear(data, user.id);
    return { success: true, message: `Denuncia registrada. Número de radicado: ${d.radicado}` };
  },

  listarMisDenuncias() {
    const user = AuthService.getCurrentUser();
    if (!user) return [];
    return DenunciaService.getByDenunciante(user.id);
  },

  buscarPorRadicado(radicado) {
    if (!radicado) return null;
    return DenunciaService.findByRadicado(radicado.trim());
  }
};
