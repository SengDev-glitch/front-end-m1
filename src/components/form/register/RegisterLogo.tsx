export default function RegisterLogo() {
  return (
    <div className="mx-auto">
      <a href="">
        <img
          src="https://images.shadcnspace.com/assets/logo/logo-icon-black.svg"
          alt="shadcnspace"
          className="dark:hidden h-10 w-10"
        />
        <img
          src="https://images.shadcnspace.com/assets/logo/logo-icon-white.svg"
          alt="shadcnspace"
          className="hidden dark:block h-10 w-10"
        />
      </a>
    </div>
  );
}