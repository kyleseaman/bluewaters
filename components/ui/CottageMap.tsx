import { fullAddress } from "@/content/site";

export function CottageMap({ className }: { className?: string }) {
  return (
    <iframe
      title="Blue Waters Cottages location"
      src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
      className={className}
      width="100%"
      height="400"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
