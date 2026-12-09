import {
  FormSectionConfig,
  SelectOption,
} from '../../../shared/components/dynamic-form-modal/dynamic-form.model';

export const TIPO_DOCUMENTO_OPTIONS: SelectOption[] = [
  { label: 'DNI (Documento Nacional de Identidad)', value: 1 },
  { label: 'RUC', value: 2 },
];

export function createUserFormSections(): FormSectionConfig[] {
  return [
    {
      step: '01',
      title: 'Identificación del Colaborador',
      description: 'Tipo de documento, número de identidad y nombre completo o razón social.',
      fields: [
        {
          name: 'tipoDocumento',
          label: 'Tipo de documento',
          type: 'select',
          icon: 'badge',
          defaultValue: 1,
          options: TIPO_DOCUMENTO_OPTIONS,
          required: true,
          colSpan: 6,
        },
        {
          name: 'numeroDocumento',
          label: 'Número de documento',
          placeholder: 'Ej. 72489103',
          icon: 'pin',
          required: true,
          pattern: /^[a-zA-Z0-9]{6,12}$/,
          patternMessage: 'Ingresa entre 8 y 11 dígitos numéricos.',
          maxLength: 12,
          mono: true,
          colSpan: 6,
          dynamicRules: [
            {
              dependsOn: 'tipoDocumento',
              whenValue: 1, // DNI
              pattern: /^\d{8}$/,
              patternMessage: 'El DNI debe tener exactamente 8 dígitos numéricos.',
              maxLength: 8,
              placeholder: 'Ej. 72489103 (8 dígitos)',
            },
            {
              dependsOn: 'tipoDocumento',
              whenValue: 2, // RUC
              pattern: /^\d{11}$/,
              patternMessage: 'El RUC debe tener exactamente 11 dígitos numéricos.',
              maxLength: 11,
              placeholder: 'Ej. 20601234561 (11 dígitos)',
            },
          ],
        },
        {
          name: 'nombreCompletoRazonSocial',
          label: 'Nombre completo / Razón social',
          placeholder: 'Ej. Jhoselin Cano',
          icon: 'person',
          required: true,
          colSpan: 12,
        },
      ],
    },
    {
      step: '02',
      title: 'Acceso y Asignación Operativa',
      description: 'Correo institucional y sucursal asignada por consulta bajo demanda.',
      fields: [
        {
          name: 'email',
          label: 'Correo electrónico',
          type: 'email',
          placeholder: 'Ej. jhoselin@gmail.com',
          icon: 'mail',
          required: true,
          colSpan: 6,
        },
        {
          name: 'sedeId',
          label: 'Sede asignada',
          type: 'lookup',
          placeholder: 'Filtra por nombre, ubigeo o distrito...',
          consultButtonLabel: 'Consultar sedes',
          lookupItems: [],
          isLoadingLookup: false,
          selectedLookupItem: null,
          required: true,
          colSpan: 6,
        },
      ],
    },
  ];
}