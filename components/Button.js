import Link from "next/link";
import styles from "./Button.module.css";

const DEFAULT_SUBMIT_LABEL = "Envoyer";
const DEFAULT_LINK_LABEL = "Voir plus";

export default function Button({ href, children, variant = "primary", type = "link" }) {
  const variantClass =
    variant === "accent"
      ? styles.accent
      : variant === "secondary"
        ? styles.secondary
        : styles.primary;
  const className = `${styles.button} ${variantClass}`;
  const hasLabel = children != null && children !== "";
  const label = hasLabel ? children : (type === "button" ? DEFAULT_SUBMIT_LABEL : DEFAULT_LINK_LABEL);

  if (type === "button") {
    return (
      <button type="submit" className={className} aria-label={typeof label === "string" ? label : DEFAULT_SUBMIT_LABEL}>
        {label}
      </button>
    );
  }

  return (
    <Link href={href} className={className} aria-label={typeof label === "string" ? label : undefined}>
      {label}
    </Link>
  );
}
