const PIN_GAS_PAGOS = [
  {
    id: "pago-efectivo",
    nombre: "Efectivo contra entrega",
    descripcion: "Pagas al repartidor cuando recibes el pedido. La central confirma el monto.",
    disponible: true
  },
  {
    id: "pago-transferencia",
    nombre: "Transferencia",
    descripcion: "La central te indica la cuenta para transferir. El cobro se confirma por llamada.",
    disponible: true
  },
  {
    id: "pago-yape",
    nombre: "Yape (simulado)",
    descripcion: "Método simulado para demostración. No se realiza un cobro real.",
    disponible: true
  },
  {
    id: "pago-plin",
    nombre: "Plin (simulado)",
    descripcion: "Método simulado para demostración. No se realiza un cobro real.",
    disponible: true
  }
];
