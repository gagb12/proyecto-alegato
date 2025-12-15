const Utils = {
  generarRadicado() {
    const f = new Date();
    return (
      f.getFullYear().toString().slice(-2) +
      String(f.getMonth() + 1).padStart(2, '0') +
      String(f.getDate()).padStart(2, '0') +
      '-' +
      Math.random().toString(36).substring(2, 6).toUpperCase()
    );
  },
  hoyISO() {
    return new Date().toISOString().split('T')[0];
  }
};
