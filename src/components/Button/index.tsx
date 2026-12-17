import { AnchorHTMLAttributes, ReactNode } from "react";
import * as S from "./styles";

interface  PropsButtonLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  name: string;
  href: string;
  icon?: ReactNode;
}

function ButtonLink({ name, href,icon, ...rest}: PropsButtonLink) {
  return (
    <S.ContainerButtonLink>
      <S.ButtonLink href={href} role="link" {...rest} >
        {icon}
        {name}
      </S.ButtonLink>
    </S.ContainerButtonLink>
  );
}

export default ButtonLink;
