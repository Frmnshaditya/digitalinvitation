interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <img
      src="/icons/whatsapp.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain shrink-0 select-none`}
    />
  );
}

export function InstagramIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <img
      src="/icons/instagram.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain shrink-0 select-none`}
    />
  );
}

export function TikTokIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <img
      src="/icons/tiktok.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain shrink-0 select-none`}
    />
  );
}

export function GmailIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <img
      src="/icons/gmail.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain shrink-0 select-none`}
    />
  );
}

export function WebsiteIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <img
      src="/icons/website.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain shrink-0 select-none`}
    />
  );
}
