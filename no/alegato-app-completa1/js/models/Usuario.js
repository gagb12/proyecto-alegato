class Usuario {
  constructor(data) {
    this.id = data.id || Date.now();
    this.nombre = data.nombre;
    this.tipoDoc = data.tipoDoc;
    this.numDoc = data.numDoc;
    this.celular = data.celular;
    this.correo = data.correo || '';
    this.departamento = data.departamento;
    this.ciudad = data.ciudad;
    this.direccion = data.direccion || '';
    this.rol = data.rol || 'denunciante';
    this.password = data.password;
  }
}
