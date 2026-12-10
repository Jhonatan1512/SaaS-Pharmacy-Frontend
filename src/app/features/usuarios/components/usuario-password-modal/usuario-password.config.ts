import { FormSectionConfig } from "../../../../shared/components/dynamic-form-modal/dynamic-form.model";

export const USER_PASSWORD_FORM_SECTIONS: FormSectionConfig[] = [
  {
    step: '01',
    title: 'Nueva Credencial de Acceso',
    description: 'Define una contraseña segura de al menos 6 caracteres para el colaborador.',
    infoCallout: {
      title: 'Requisitos obligatorios de seguridad:',
      items: [
        'Mínimo 6 caracteres de longitud',
        'Al menos una letra mayúscula (A-Z)',
        'Al menos una letra minúscula (a-z)', 
        'Al menos un número (0-9)',
        'Al menos un carácter especial (@$!%*?&#._-)',
      ], 
    }, 
    fields: [ 
      {
        name: 'nuevaPassword',
        label: 'Nueva contraseña',
        type: 'password',
        placeholder: 'Mínimo 6 caracteres',
        icon: 'lock',
        required: true,
        minLength: 6,
        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/,
        patternMessage:
          'Debe incluir mayúscula, minúscula, número y carácter especial (mín. 6 caracteres).',
        colSpan: 12, 
      },
      {
        name: 'confirmarPassword',
        label: 'Confirmar nueva contraseña',
        type: 'password',
        placeholder: 'Repite la nueva contraseña',
        icon: 'verified_user',
        required: true,
        matchField: 'nuevaPassword',
        matchMessage: 'Las contraseñas ingresadas no coinciden.',
        colSpan: 12,
      },
    ],
  },
];