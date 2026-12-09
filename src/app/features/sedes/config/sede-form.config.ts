import { FormSectionConfig } from "../../../shared/components/dynamic-form-modal/dynamic-form.model";


export const SEDE_FORM_SECTIONS: FormSectionConfig[] = [
  {
    step: '01',
    title: 'Identificación y Contacto',
    description: 'Nombre oficial con el que operará la sucursal y teléfono de atención.',
    fields: [
      {
        name: 'nombre',
        label: 'Nombre de la sede',
        placeholder: 'Ej. Sede Central - Trujillo',
        icon: 'storefront',
        required: true,
        colSpan: 8,
      },
      {
        name: 'telefono',
        label: 'Teléfono',
        placeholder: 'Ej. 944241890',
        icon: 'call',
        pattern: /^\d{9}$/,
        patternMessage: 'Ingresa 9 dígitos numéricos.',
        maxLength: 9,
        colSpan: 4,
      },
    ],
  },
  {
    step: '02',
    title: 'Jurisdicción Geográfica y Ubigeo',
    description: 'Código oficial INEI de 6 dígitos y ubicación política.',
    fields: [
      {
        name: 'ubigeo',
        label: 'Ubigeo',
        placeholder: '130101',
        icon: 'pin',
        required: true,
        pattern: /^\d{6}$/,
        patternMessage: 'Debe tener 6 dígitos.',
        maxLength: 6,
        mono: true,
        colSpan: 3,
      },
      {
        name: 'departamento',
        label: 'Departamento',
        placeholder: 'La Libertad',
        required: true,
        colSpan: 3,
      },
      {
        name: 'provincia',
        label: 'Provincia',
        placeholder: 'Trujillo',
        required: true,
        colSpan: 3,
      },
      {
        name: 'distrito',
        label: 'Distrito',
        placeholder: 'Ej. Víctor Larco',
        required: true,
        colSpan: 3,
      },
    ],
  },
  {
    step: '03',
    title: 'Dirección del Establecimiento',
    description: 'Avenida o jirón, numeración exacta y referencia.',
    fields: [
      {
        name: 'direccion',
        label: 'Dirección completa',
        placeholder: 'Ej. Jr. Pizarro 542, Centro Histórico',
        icon: 'location_on',
        required: true,
        colSpan: 12,
      },
    ],
  },
];