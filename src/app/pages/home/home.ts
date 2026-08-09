import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Ingredientes {
  lechuga: boolean;
  salsaTomate: boolean;
  guacamole: boolean;
  crema: boolean;
  quesoSeco: boolean;
  salsa: boolean;
}

interface Personalizacion {
  ingredientes: Ingredientes;
  preparacion: 'preparado' | 'aparte';
  comentario: string;
}

interface PlatilloVariante {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;

  // Si todas las piezas se preparan igual
  modo: 'iguales' | 'individual';

  personalizacionGeneral: Personalizacion;

  // Una personalización por pieza cuando
  // modo === 'individual'
  personalizaciones: Personalizacion[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // ==========================================
  // MODAL
  // ==========================================

  modalAbierto = false;


  // ==========================================
  // DATOS DEL CLIENTE
  // ==========================================

  nombreCliente = '';
  telefonoCliente = '';


  // ==========================================
  // QUESADILLAS
  // ==========================================

  quesadillas: PlatilloVariante[] = [

    {
      id: 'quesadilla-res',
      nombre: 'Carne deshebrada de res',
      precio: 35,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'quesadilla-chicharron',
      nombre: 'Chicharrón',
      precio: 35,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'quesadilla-queso',
      nombre: 'Solo queso',
      precio: 35,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'quesadilla-mixta',
      nombre: 'Mixta',
      precio: 45,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    }

  ];


  // ==========================================
  // GORDITAS
  // ==========================================

  gorditas: PlatilloVariante[] = [

    {
      id: 'gordita-carne',
      nombre: 'Carne deshebrada',
      precio: 35,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'gordita-carne-queso',
      nombre: 'Carne con queso',
      precio: 45,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'gordita-chicharron',
      nombre: 'Chicharrón',
      precio: 35,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'gordita-chicharron-queso',
      nombre: 'Chicharrón con queso',
      precio: 45,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    },

    {
      id: 'gordita-mixta',
      nombre: 'Mixta',
      precio: 45,
      cantidad: 0,
      modo: 'iguales',
      personalizacionGeneral: this.crearPersonalizacion(),
      personalizaciones: []
    }

  ];


  // ==========================================
  // FLAUTAS
  // ==========================================

  ordenesFlautas = 0;
  flautasExtra = 0;

  precioOrdenFlautas = 50;
  precioFlautaExtra = 15;

  modoFlautas: 'iguales' | 'individual' = 'iguales';

  personalizacionFlautas =
    this.crearPersonalizacion();

  personalizacionesFlautas:
    Personalizacion[] = [];


  // ==========================================
  // COMENTARIOS GENERALES
  // ==========================================

  comentarios = '';


  // ==========================================
  // ENTREGA
  // ==========================================

  tipoEntrega:
    'recoger' | 'domicilio' = 'recoger';

  lugarEntrega = '';
  referencias = '';


  fabricasEntrega = [
    'Maqtec',
    'Mundo de Oportunidades',
    'Tapicerías Pacífica',
    'E.O.S',
    'HeatTrak'
  ];


  otrosLugaresEntrega = [
    'Clínica 20',
    'Casino Carrusel',
    'Calimax Mesa',
    'Plaza Las Brisas',
    'Plaza Carrousel'
  ];


  // ==========================================
  // TIEMPOS
  // ==========================================

  tiempoRecoger = '';
  tiempoEntrega = '';


  opcionesTiempoRecoger = [
    'En 15 minutos',
    'En 30 minutos',
    'En 45 minutos',
    'En 1 hora',
    'En más de 1 hora'
  ];


  opcionesTiempoEntrega = [
    '20 - 30 minutos',
    '30 - 45 minutos',
    '45 - 60 minutos',
    'Más de 1 hora'
  ];


  // ==========================================
  // PAGO
  // ==========================================

  pagaCon: number | null = null;


  // ==========================================
  // CREAR PERSONALIZACIÓN
  // ==========================================

  crearPersonalizacion(): Personalizacion {

    return {

      ingredientes: {

        lechuga: true,
        salsaTomate: true,
        guacamole: true,
        crema: true,
        quesoSeco: true,
        salsa: true

      },

      preparacion: 'preparado',

      comentario: ''

    };
  }


  // ==========================================
  // MODAL
  // ==========================================

  abrirModal(): void {

    this.modalAbierto = true;

  }


  cerrarModal(): void {

    this.modalAbierto = false;

  }


  // ==========================================
  // AUMENTAR VARIANTE
  // ==========================================

  aumentarVariante(
    platillo: PlatilloVariante
  ): void {

    platillo.cantidad++;

    platillo.personalizaciones.push(
      this.crearPersonalizacion()
    );

  }


  // ==========================================
  // DISMINUIR VARIANTE
  // ==========================================

  disminuirVariante(
    platillo: PlatilloVariante
  ): void {

    if (platillo.cantidad <= 0) {
      return;
    }

    platillo.cantidad--;

    platillo.personalizaciones.pop();

  }


  // ==========================================
  // CAMBIAR MODO
  // ==========================================

  cambiarModo(
    platillo: PlatilloVariante
  ): void {

    if (platillo.modo === 'individual') {

      while (
        platillo.personalizaciones.length <
        platillo.cantidad
      ) {

        platillo.personalizaciones.push(
          this.crearPersonalizacion()
        );

      }

    }

  }


  // ==========================================
  // FLAUTAS
  // ==========================================

  aumentarFlautas(): void {

    this.ordenesFlautas++;

    // Cada orden contiene 4 flautas.
    // Creamos personalizaciones individuales
    // por orden.
    this.personalizacionesFlautas.push(
      this.crearPersonalizacion()
    );

  }


  disminuirFlautas(): void {

    if (this.ordenesFlautas <= 0) {
      return;
    }

    this.ordenesFlautas--;

    this.personalizacionesFlautas.pop();

    if (this.ordenesFlautas === 0) {

      this.flautasExtra = 0;

    }

  }


  aumentarFlautaExtra(): void {

    if (this.ordenesFlautas > 0) {

      this.flautasExtra++;

    }

  }


  disminuirFlautaExtra(): void {

    if (this.flautasExtra > 0) {

      this.flautasExtra--;

    }

  }


  // ==========================================
  // SABER SI HAY PRODUCTOS
  // ==========================================

  hayQuesadillas(): boolean {

    return this.quesadillas.some(
      producto => producto.cantidad > 0
    );

  }


  hayGorditas(): boolean {

    return this.gorditas.some(
      producto => producto.cantidad > 0
    );

  }


  hayProductos(): boolean {

    return (
      this.hayQuesadillas() ||
      this.hayGorditas() ||
      this.ordenesFlautas > 0
    );

  }


  // ==========================================
  // TOTAL
  // ==========================================

  calcularTotal(): number {

    const totalQuesadillas =
      this.quesadillas.reduce(
        (total, producto) =>
          total +
          producto.cantidad *
          producto.precio,
        0
      );


    const totalGorditas =
      this.gorditas.reduce(
        (total, producto) =>
          total +
          producto.cantidad *
          producto.precio,
        0
      );


    const totalFlautas =
      this.ordenesFlautas *
      this.precioOrdenFlautas;


    const totalFlautasExtra =
      this.flautasExtra *
      this.precioFlautaExtra;


    return (
      totalQuesadillas +
      totalGorditas +
      totalFlautas +
      totalFlautasExtra
    );

  }


  // ==========================================
  // CAMBIO
  // ==========================================

  calcularCambio(): number {

    if (this.pagaCon === null) {
      return 0;
    }

    return (
      this.pagaCon -
      this.calcularTotal()
    );

  }


  // ==========================================
  // INGREDIENTES EN TEXTO
  // ==========================================

  obtenerIngredientes(
    ingredientes: Ingredientes
  ): string {

    const lista: string[] = [];


    if (ingredientes.lechuga) {

      lista.push('Lechuga');

    }


    if (ingredientes.salsaTomate) {

      lista.push('Salsa de tomate');

    }


    if (ingredientes.guacamole) {

      lista.push('Guacamole');

    }


    if (ingredientes.crema) {

      lista.push('Crema');

    }


    if (ingredientes.quesoSeco) {

      lista.push('Queso seco');

    }


    if (ingredientes.salsa) {

      lista.push('Salsa');

    }


    if (lista.length === 0) {

      return 'Sin ingredientes';

    }


    return lista.join(', ');

  }


  // ==========================================
  // TEXTO DE PERSONALIZACIÓN
  // ==========================================

  obtenerPersonalizacionTexto(
    personalizacion: Personalizacion
  ): string {

    let texto = '';

    texto +=
      `Ingredientes: ${this.obtenerIngredientes(
        personalizacion.ingredientes
      )}\n`;


    texto +=
      `Preparación: ${
        personalizacion.preparacion === 'aparte'
          ? 'Todo aparte'
          : 'En el platillo'
      }\n`;


    if (
      personalizacion.comentario.trim() !== ''
    ) {

      texto +=
        `Indicaciones: ${personalizacion.comentario}\n`;

    }


    return texto;

  }


  // ==========================================
  // AGREGAR GRUPO AL MENSAJE
  // ==========================================

  agregarGrupoAlMensaje(
    titulo: string,
    emoji: string,
    productos: PlatilloVariante[]
  ): string {

    const seleccionados =
      productos.filter(
        producto =>
          producto.cantidad > 0
      );


    if (seleccionados.length === 0) {

      return '';

    }


    let texto =
      `${emoji} *${titulo}*\n`;


    seleccionados.forEach(
      producto => {

        texto +=
          `\n${producto.cantidad} x ${producto.nombre}`;

        texto +=
          ` - $${producto.cantidad * producto.precio}\n`;


        // TODAS IGUALES

        if (
          producto.modo === 'iguales'
        ) {

          texto +=
            this.obtenerPersonalizacionTexto(
              producto.personalizacionGeneral
            );

        }


        // INDIVIDUALES

        else {

          producto.personalizaciones
            .slice(
              0,
              producto.cantidad
            )
            .forEach(
              (
                personalizacion,
                index
              ) => {

                texto +=
                  `\n  Pieza #${index + 1}\n`;

                texto +=
                  this.obtenerPersonalizacionTexto(
                    personalizacion
                  );

              }
            );

        }

      }
    );


    return texto + '\n';

  }


  // ==========================================
  // ENVIAR PEDIDO
  // ==========================================

  enviarPedido(): void {

    // CLIENTE

    if (
      this.nombreCliente.trim() === ''
    ) {

      alert(
        'Por favor escribe tu nombre.'
      );

      return;

    }


    if (
      this.telefonoCliente.trim() === ''
    ) {

      alert(
        'Por favor escribe tu teléfono.'
      );

      return;

    }


    // PRODUCTOS

    if (!this.hayProductos()) {

      alert(
        'Selecciona al menos un platillo.'
      );

      return;

    }


    // RECOGER

    if (
      this.tipoEntrega === 'recoger' &&
      this.tiempoRecoger === ''
    ) {

      alert(
        'Selecciona en cuánto tiempo pasarás a recoger.'
      );

      return;

    }


    // ENTREGA

    if (
      this.tipoEntrega === 'domicilio' &&
      this.lugarEntrega === ''
    ) {

      alert(
        'Selecciona un punto autorizado de entrega.'
      );

      return;

    }


    if (
      this.tipoEntrega === 'domicilio' &&
      this.tiempoEntrega === ''
    ) {

      alert(
        'Selecciona el tiempo de entrega.'
      );

      return;

    }


    // EFECTIVO

    if (
      this.pagaCon !== null &&
      this.pagaCon <
      this.calcularTotal()
    ) {

      alert(
        'La cantidad con la que pagarás no puede ser menor al total.'
      );

      return;

    }


    // ==========================================
    // MENSAJE
    // ==========================================

    let mensaje =
      `🌮 *ANTOJITOS MEXICANOS EL CHUY*\n\n`;


    mensaje +=
      `*NUEVO PEDIDO*\n\n`;


    mensaje +=
      `👤 *Cliente:* ${this.nombreCliente}\n`;


    mensaje +=
      `📱 *Teléfono:* ${this.telefonoCliente}\n\n`;


    mensaje +=
      `🍽️ *PEDIDO*\n\n`;


    // QUESADILLAS

    mensaje +=
      this.agregarGrupoAlMensaje(
        'QUESADILLAS',
        '🌮',
        this.quesadillas
      );


    // GORDITAS

    mensaje +=
      this.agregarGrupoAlMensaje(
        'GORDITAS',
        '🫓',
        this.gorditas
      );


    // FLAUTAS

    if (
      this.ordenesFlautas > 0
    ) {

      mensaje +=
        `🌯 *FLAUTAS*\n\n`;


      mensaje +=
        `${this.ordenesFlautas} x Orden de 4`;

      mensaje +=
        ` - $${this.ordenesFlautas * this.precioOrdenFlautas}\n`;


      if (
        this.modoFlautas === 'iguales'
      ) {

        mensaje +=
          this.obtenerPersonalizacionTexto(
            this.personalizacionFlautas
          );

      }

      else {

        this.personalizacionesFlautas
          .slice(
            0,
            this.ordenesFlautas
          )
          .forEach(
            (
              personalizacion,
              index
            ) => {

              mensaje +=
                `\nOrden #${index + 1}\n`;

              mensaje +=
                this.obtenerPersonalizacionTexto(
                  personalizacion
                );

            }
          );

      }


      if (
        this.flautasExtra > 0
      ) {

        mensaje +=
          `\n${this.flautasExtra} x Flauta extra`;

        mensaje +=
          ` - $${this.flautasExtra * this.precioFlautaExtra}\n`;

      }


      mensaje += '\n';

    }


    // INDICACIONES GENERALES

    if (
      this.comentarios.trim() !== ''
    ) {

      mensaje +=
        `📝 *INDICACIONES GENERALES*\n`;

      mensaje +=
        `${this.comentarios}\n\n`;

    }


    // ENTREGA

    mensaje +=
      `🚚 *FORMA DE ENTREGA*\n`;


    if (
      this.tipoEntrega === 'domicilio'
    ) {

      mensaje +=
        `Entrega en punto autorizado\n`;

      mensaje +=
        `📍 Lugar: ${this.lugarEntrega}\n`;

      mensaje +=
        `⏱️ Tiempo: ${this.tiempoEntrega}\n`;


      if (
        this.referencias.trim() !== ''
      ) {

        mensaje +=
          `📌 Referencia: ${this.referencias}\n`;

      }

    }

    else {

      mensaje +=
        `Recoger en el local\n`;

      mensaje +=
        `⏱️ Pasará a recoger: ${this.tiempoRecoger}\n`;

    }


    mensaje += '\n';


    // PAGO

    mensaje +=
      `💵 *FORMA DE PAGO*\n`;

    mensaje +=
      `Efectivo\n`;


    if (
      this.pagaCon !== null
    ) {

      mensaje +=
        `Paga con: $${this.pagaCon}\n`;

      mensaje +=
        `Cambio: $${this.calcularCambio()}\n`;

    }


    mensaje += '\n';


    // TOTAL

    mensaje +=
      `💰 *TOTAL: $${this.calcularTotal()}*`;


    // WHATSAPP

    const numeroWhatsApp =
      '526641574916';


    const url =
      `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
        mensaje
      )}`;


    window.open(
      url,
      '_blank'
    );

  }

}