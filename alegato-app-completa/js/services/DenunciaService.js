const DenunciaService = {
  KEY_DENUNCIAS: 'alegato_denuncias',

  getAll() {
    return Storage.get(this.KEY_DENUNCIAS, []);
  },

  saveAll(list) {
    Storage.set(this.KEY_DENUNCIAS, list);
  },

  crear(data, usuarioId) {
    const list = this.getAll();
    const d = new Denuncia(data, usuarioId);
    list.push(d);
    this.saveAll(list);
    return d;
  },

  getByDenunciante(id) {
    return this.getAll().filter(d => d.denuncianteId === id);
  },

  findByRadicado(radicado) {
    return this.getAll().find(d => d.radicado === radicado);
  },

  actualizar(id, cambios) {
    const list = this.getAll();
    const index = list.findIndex(d => d.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...cambios };
      this.saveAll(list);
      return { success: true };
    }
    return { success: false };
  }
};
