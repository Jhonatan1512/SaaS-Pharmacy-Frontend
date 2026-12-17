import { FormSectionConfig } from '../../../shared/components/dynamic-form-modal/dynamic-form.model';

export const LOTE_EDIT_FORM_SECTIONS: FormSectionConfig[] = [
  {
    step: '01',
    title: 'Datos del Lote',
    description: 'Modifica solo los campos que necesites corregir. Los demás permanecerán sin cambios.',
    fields: [
      {
        name: 'productoId',
        label: 'Producto asociado',
        type: 'select',
        placeholder: 'Selecciona un producto',
        icon: 'medication',
        colSpan: 12,
        options: [], 
      },
      {
        name: 'codigoLote',
        label: 'Código de lote',
        placeholder: 'Ej. LOT-2026-A',
        icon: 'qr_code_2',
        mono: true,
        colSpan: 6,
      },
      {
        name: 'fechaVencimiento',
        label: 'Fecha de vencimiento',
        type: 'date',
        icon: 'event',
        colSpan: 6,
      },
      {
        name: 'precioCostoUnitario',
        label: 'Precio costo unitario (S/)',
        type: 'number',
        icon: 'payments',
        colSpan: 6,
      },
      {
        name: 'cantidadInicialUnidades',
        label: 'Cantidad Inicial',
        type: 'number',
        icon: 'payments',
        colSpan: 6,
      },
    ],
  },
];