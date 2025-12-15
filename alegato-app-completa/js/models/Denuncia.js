class Denuncia {
  constructor(data, denuncianteId) {
    this.id = data.id || Date.now();
    this.radicado = data.radicado || Utils.generarRadicado();
    this.denuncianteId = denuncianteId;
    this.tipoCaso = data.tipoCaso;
    this.relato = data.relato;
    this.fechaHechos = data.fechaHechos;
    this.departamento = data.departamento;
    this.ciudad = data.ciudad;
    this.direccion = data.direccion || '';
    this.responsables = data.responsables || '';
    this.pruebas = data.pruebas;
    this.estado = data.estado || 'Denuncia recibida';
    this.prioridad = data.prioridad || 'Media';
    this.fechaRegistro = data.fechaRegistro || Utils.hoyISO();
    this.observaciones = data.observaciones || '';
    this.autoridadCompetente = data.autoridadCompetente || '';
    this.actuaciones = data.actuaciones || [];
  }
}
