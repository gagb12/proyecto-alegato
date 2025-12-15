const AuthController = {
  registrarDenunciante(data) {
    if (!data.nombre || !data.tipoDoc || !data.numDoc || !data.celular || !data.departamento || !data.ciudad || !data.password) {
      return { success: false, message: 'Por favor completa todos los campos obligatorios.' };
    }
    return AuthService.registrarDenunciante(data);
  },

  login(email, password, rol) {
    if (!email || !password || !rol) {
      return { success: false, message: 'Debes completar todos los campos.' };
    }
    return AuthService.login(email, password, rol);
  }
};
