import { FormSectionConfig } from "../../../../shared/components/dynamic-form-modal/dynamic-form.model";

export const USER_PASSWORD_FORM_SECTIONS: FormSectionConfig[] = [
  {
    step: '01',
    title: 'Nueva Credencial de Acceso',
    description: 'Define una contraseña segura de al menos 6 caracteres para el colaborador.',
    fields: [
      {
        name: 'nuevaPassword',
        label: 'Nueva contraseña',
        type: 'password',
        placeholder: 'Mínimo 8 caracteres',
        icon: 'lock',
        required: true,
        minLength: 6,
        colSpan: 12,
      },
      {
        name: 'confirmarPassword',
        label: 'Confirmar nueva contraseña',
        type: 'password',
        placeholder: 'Repite la nueva contraseña',
        icon: 'verified_user',
        required: true,
        matchField: 'newPassword',
        matchMessage: 'Las contraseñas ingresadas no coinciden.',
        colSpan: 12,
      },
    ],
  },
];