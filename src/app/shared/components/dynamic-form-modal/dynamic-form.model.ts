import { LookupItem } from '../entity-lookup-field/entity-lookup.model';

export type FormFieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'password'
  | 'select'
  | 'textarea'
  | 'date'
  | 'checkbox'
  | 'lookup';

export interface SelectOption {
  label: string;
  value: any;
}

export interface DynamicValidationRule {
  dependsOn: string;
  whenValue: any;
  pattern: RegExp;
  patternMessage: string;
  maxLength?: number;
  placeholder?: string;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type?: FormFieldType;
  placeholder?: string;
  icon?: string;
  defaultValue?: any;
  required?: boolean;
  pattern?: RegExp;
  patternMessage?: string;
  minLength?: number;
  maxLength?: number;

  colSpan?: 12 | 8 | 6 | 4 | 3;
  mono?: boolean;
  options?: SelectOption[];
  disabledOnEdit?: boolean;

  dynamicRules?: DynamicValidationRule[];

  consultButtonLabel?: string;
  lookupItems?: LookupItem[];
  isLoadingLookup?: boolean;
  selectedLookupItem?: LookupItem | null;

  matchField?: string;
  matchMessage?: string;

  visibleWhen?: {
    field: string;
    equals: any;
  };
}

export interface FormSectionConfig {
  step?: string;
  title: string;
  description?: string;
  infoCallout?: {
    title: string;
    items: string[];
  };
  fields: FormFieldConfig[];
}