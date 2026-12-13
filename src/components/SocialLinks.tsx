import { FileText, Github, Linkedin, Mail } from "lucide-react";

export const socials = [
  { label: "Email", href: "mailto:kirinathkathiresan@email.com", Icon: Mail },
  { label: "GitHub", href: "https://github.com/Masked-peculiarity", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kirinath-k-1b3371323/", Icon: Linkedin },
  { label: "Resume", href: "/resume_sde_01.pdf", Icon: FileText },
];

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
            className="nb-btn bg-card"><Icon size={18} aria-hidden /> {label}</a>
        </li>
      ))}
    </ul>
  );
}
