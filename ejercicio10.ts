type PagoTarjeta = {
  metodo: "tarjeta";
  numeroTarjeta: string;
  cvv: string;
};

type PagoTransferencia = {
  metodo: "transferencia";
  banco: string;
  numeroCuenta: string;
};

type PagoEfectivo = {
  metodo: "efectivo";
};

type Pago = PagoTarjeta | PagoTransferencia | PagoEfectivo;

function validarPago(pago: Pago): boolean {
  if (pago.metodo === "efectivo") {
    return true;
  }

  if (pago.metodo === "tarjeta") {
    return pago.numeroTarjeta.trim().length > 0 && pago.cvv.trim().length > 0;
  }

  return pago.banco.trim().length > 0 && pago.numeroCuenta.trim().length > 0;
}

const pagoDemo: Pago = {
  metodo: "transferencia",
  banco: "Bancolombia",
  numeroCuenta: "123456789",
};

console.log("Pago valido:", validarPago(pagoDemo));
