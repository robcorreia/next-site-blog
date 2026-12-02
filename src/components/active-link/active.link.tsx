import { cn } from "@/lib/utils";
import { useRouter } from "next/router";
import Link, { type LinkProps } from "next/link";

type ActiveLinkProps = {
  children: React.ReactNode;
} & LinkProps;

export const ActiveLink = ({ children, href, ...rest }: ActiveLinkProps) => {
  const router = useRouter();
  const isCurrentPath =
    router.asPath === href ||
    router.asPath === rest.as ||
    router.asPath.startsWith(rest.as as string);

  return (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-blue-500",
        isCurrentPath ? "text-blue-500" : "text-muted-foreground",
      )}
    >
      {children}
    </Link>
  );
};
