import { FormSectionConfig } from '../../../shared/components/dynamic-form-modal/dynamic-form.model';

export const INVENTARIO_SEDE_FORM_SECTIONS: FormSectionConfig[] = [
  {
    step: '01',
    title: 'Destino y Lote',
    description: 'Selecciona la sede de destino y el lote disponible en Almacén Central.',
    fields: [
      {
        name: 'sedeId',
        label: 'Sede / Sucursal destino',
        type: 'select',
        placeholder: 'Selecciona una sede',
        icon: 'storefront',
        required: true,
        colSpan: 6,
        options: [], 
      },
      {
        name: 'loteId',
        label: 'Lote a derivar',
        type: 'select',
        placeholder: 'Selecciona un lote',
        icon: 'qr_code_2',
        required: true,
        colSpan: 6,
        options: [], 
      },
      {
        name: 'stockFisicoUnidades',
        label: 'Cantidad a transferir (unidades)',
        type: 'number',
        placeholder: 'Ej. 50',
        icon: 'inventory_2',
        required: true,
        colSpan: 12,
      },
    ],
  },
  {
    step: '02',
    title: 'Precios de Venta en Sede (S/)',
    description: 'Define los precios al público aplicables para esta sucursal.',
    fields: [
      {
        name: 'precioVentaUnidad',
        label: 'Precio unidad (S/)',
        type: 'number',
        placeholder: '0.00',
        icon: 'payments',
        required: true,
        colSpan: 4,
      },
      {
        name: 'precioVentaBlister',
        label: 'Precio blíster (S/)',
        type: 'number',
        placeholder: '0.00',
        icon: 'payments',
        required: true,
        colSpan: 4,
      },
      {
        name: 'precioVentaCaja',
        label: 'Precio caja (S/)',
        type: 'number',
        placeholder: '0.00',
        icon: 'payments',
        required: true,
        colSpan: 4,
      },
    ],
  },
];