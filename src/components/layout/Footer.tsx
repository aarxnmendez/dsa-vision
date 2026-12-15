import { useTranslation } from "react-i18next";
import { AUTHOR_LINKEDIN } from "../../constants/social";
import { LinkedInIcon } from "../ui/BrandIcons";
import { IconLinkButton } from "../ui/IconLinkButton";
import { AuthorCredit } from "./AuthorCredit";

export function Footer() {
  const { t } = useTranslation("common");

  return (
    <footer className="w-full border-t-2 border-edge bg-surface">
      <div className="mx-auto flex w-full max-w-container-max items-center justify-between gap-2 px-margin-mobile py-4 md:px-gutter xl:px-8">
        <AuthorCredit />
        <IconLinkButton
          href={AUTHOR_LINKEDIN.url}
          label={t("footer.linkedinAria", { handle: AUTHOR_LINKEDIN.handle })}
          variant="flat"
        >
          <LinkedInIcon className="size-[18px]" />
        </IconLinkButton>
      </div>
    </footer>
  );
}
