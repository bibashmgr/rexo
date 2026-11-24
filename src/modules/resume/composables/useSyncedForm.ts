import { watch } from "vue";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import type { ZodTypeAny, infer as ZodInfer } from "zod";

/**
 * A vee-validate form that writes every change straight back to the store (the preview is live),
 * while still showing validation errors on the fields.
 */
export function useSyncedForm<S extends ZodTypeAny>(
  schema: S,
  initialValues: ZodInfer<S>,
  onChange: (values: ZodInfer<S>) => void,
) {
  const form = useForm({
    validationSchema: toTypedSchema(schema),
    // Copy so the form never mutates store state directly.
    initialValues: JSON.parse(JSON.stringify(initialValues)),
  });

  watch(
    form.values,
    (values) => onChange(JSON.parse(JSON.stringify(values)) as ZodInfer<S>),
    { deep: true },
  );

  return form;
}
