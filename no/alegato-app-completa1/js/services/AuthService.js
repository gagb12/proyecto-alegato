const AuthService = {
  KEY_USUARIOS: 'alegato_usuarios',
  KEY_SESION: 'alegato_sesion',

  getUsuarios() {
    let usuarios = Storage.get(this.KEY_USUARIOS, []);
    if (!usuarios || usuarios.length === 0) {
      // Usuarios demo para gestor y admin
      usuarios = [
        new Usuario({
          id: 1,
          nombre: 'Gestor demo',
          tipoDoc: 'CC',
          numDoc: '1',
          celular: '3000000000',
          correo: 'gestor@alegato.org',
          departamento: 'BOG',
          ciudad: 'Bogotá D.C.',
          direccion: '',
          rol: 'gestor',
          password: 'demo123'
        }),
        new Usuario({
          id: 2,
          nombre: 'Admin demo',
          tipoDoc: 'CC',
          numDoc: '2',
          celular: '3000000001',
          correo: 'admin@alegato.org',
          departamento: 'BOG',
          ciudad: 'Bogotá D.C.',
          direccion: '',
          rol: 'admin',
          password: 'demo123'
        })
      ];
      Storage.set(this.KEY_USUARIOS, usuarios);
    }
    return usuarios;
  },

  saveUsuarios(usuarios) {
    Storage.set(this.KEY_USUARIOS, usuarios);
  },

  registrarDenunciante(data) {
    const usuarios = this.getUsuarios();
    if (data.correo && usuarios.some(u => u.correo === data.correo)) {
      return { success: false, message: 'Ya existe un usuario con este correo.' };
    }
    const nuevo = new Usuario({ ...data, rol: 'denunciante' });
    usuarios.push(nuevo);
    this.saveUsuarios(usuarios);
    return { success: true, message: 'Cuenta creada correctamente. Ahora puedes iniciar sesión.' };
  },

  login(email, password, rol) {
    const usuarios = this.getUsuarios();
    const user = usuarios.find(u => u.correo === email && u.password === password && u.rol === rol);
    if (!user) {
      return { success: false, message: 'Credenciales o rol no válidos.' };
    }
    Storage.set(this.KEY_SESION, user);
    return { success: true, user };
  },

  getCurrentUser() {
    return Storage.get(this.KEY_SESION, null);
  },

  logout() {
    localStorage.removeItem(this.KEY_SESION);
  }
};
