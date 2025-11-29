import type { FormEvent } from "react";

export interface FieldConfig {
  controlId: string;
  label?: string;
  type: string;
  placeholder?: string;
  md?: number;
  subFields?: {
    controlId: string;
    type: string;
    placeholder?: string;
  }[];
}

export interface UserData {
  first_name: string;
  last_name: string;
  profile_image_url: string;
}

export interface Question {
  question: string;
  text: string;
  link: string;
}

export interface FormBasicProps {
  title?: string;
  description?: string;
  submitText?: string;
  fields: FieldConfig[];
  formData: Record<string, string>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent) => void;
  confirm: Question;
}

export interface Input {
  type: string;
  label: string;
  placeholder?: string;
  name: string;
}

export interface FormProps {
  inputs: Array<Input>;
  submit: string;
  dataHandle: (data: AddItem) => void;
  initialValues?: Record<string, any>;
}

export interface AddItem {
  name: string;
  price: number;
  image: File | null;
}

export interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface ItemProp {
  product: Product;
  onDelete: (id: number | string) => void;
  onEdit: (id: number | string) => void;
}
