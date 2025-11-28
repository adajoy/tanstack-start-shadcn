import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useFormContext } from "./appForm";

const SubmitButton = () => {
  const form = useFormContext();
  
  return (
    <Field orientation="horizontal">
      <Button type="button" variant="outline" onClick={() => form.reset()}>
        Reset
      </Button>
      <Button type="submit" form={form.formId}>
        Submit
      </Button>
    </Field>
  );
};

export default SubmitButton;
