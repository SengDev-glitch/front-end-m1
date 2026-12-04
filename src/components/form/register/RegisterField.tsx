import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function RegisterFields() {
  return (
    <div className="flex flex-col gap-4">
      <Field className="gap-1.5">
        <FieldLabel htmlFor="name" className="text-sm text-muted-foreground font-normal">
          Name*
        </FieldLabel>
        <Input
          id="text"
          type="text"
          placeholder="enter your name"
          required
          className="dark:bg-background shadow-xs h-9"
        />
      </Field>
      <Field className="gap-1.5">
        <FieldLabel htmlFor="email" className="text-sm text-muted-foreground font-normal">
          Email*
        </FieldLabel>
        <Input
          id="email"
          type="email"
          placeholder="example@shadcnspace.com"
          required
          className="dark:bg-background shadow-xs h-9"
        />
      </Field>
      <Field className="gap-1.5">
        <FieldLabel htmlFor="password" className="text-sm text-muted-foreground font-normal">
          Password*
        </FieldLabel>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          required
          className="dark:bg-background shadow-xs h-9"
        />
      </Field>
    </div>
  );
}