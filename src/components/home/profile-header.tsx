import Image from "next/image";

export function ProfileHeader() {
  return (
    <div className="flex items-center gap-5">
      <Image
        src="/art/umang.webp"
        alt="Portrait of Umang Goel"
        width={60}
        height={60}
        unoptimized
        preload
        className="size-15 shrink-0 rounded-full object-cover"
      />
      <div>
        <h1 className="text-2xl leading-snug font-semibold tracking-tight text-primary">Umang Goel</h1>
        <p data-role="role" className="text-base leading-snug text-muted-foreground">
          Software &amp; AI systems
        </p>
      </div>
    </div>
  );
}
