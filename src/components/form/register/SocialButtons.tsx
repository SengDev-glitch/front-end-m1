import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

export default function SocialButtons() {
  return (
    <Field className="grid md:grid-cols-2 md:gap-6 gap-3">
      <Button
        variant="outline"
        type="button"
        className="text-sm text-medium text-card-foreground gap-2 cursor-pointer dark:bg-background rounded-lg h-9 shadow-xs"
      >
        <img
          src="https://images.shadcnspace.com/assets/svgs/icon-google.svg"
          alt="google icon"
          className="h-4 w-4"
        />
        Sign up with Google
      </Button>
      <Button
        variant="outline"
        type="button"
        className="text-sm text-medium text-card-foreground gap-2 cursor-pointer dark:bg-background rounded-lg h-9 shadow-xs"
      >
        <img
          src="https://images.shadcnspace.com/assets/svgs/icon-github.svg"
          alt="github icon"
          className="dark:hidden  h-4 w-4"
        />
        <img
          src="https://images.shadcnspace.com/assets/svgs/icon-github-white.svg"
          alt="github icon"
          className="hidden dark:block  h-4 w-4"
        />
        Sign up with Github
      </Button>
    </Field>
  );
}