import {type FieldError } from "react-hook-form";

type ErrorMap = Record<string, FieldError | undefined>;

export const useFormErrors = (errors: ErrorMap) => {
  const getError = (name: string): string | null => {
    return errors[name]?.message?.toString() ?? null;
  };

  return { getError };
};
