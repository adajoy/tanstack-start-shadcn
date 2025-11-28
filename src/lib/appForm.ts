import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import TextField from "./TextField";
import TextAreaField from "./TextAreaField";
import SubmitButton from "./SubmitButton";

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()

const { useAppForm } = createFormHook({
  fieldComponents: {
    TextField,
    TextAreaField,
  },
  formComponents: {
    SubmitButton,
  },
  fieldContext,
  formContext,
});


export default useAppForm