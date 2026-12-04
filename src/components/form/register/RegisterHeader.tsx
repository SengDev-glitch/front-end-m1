import { CardDescription, CardTitle } from "@/components/ui/card";

export default function RegisterHeader() {
  return (
    <div className="flex flex-col gap-1">
      <CardTitle className="text-2xl font-medium text-card-foreground">
        Signup to Shadcn Space
      </CardTitle>
      <CardDescription className="text-sm text-muted-foreground font-normal">
        Signup to your account now
      </CardDescription>
    </div>
  );
}