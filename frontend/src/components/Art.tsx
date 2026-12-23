export function Art({ name }: { name: string }) {
  const src = name === "hero" ? "/camera.webp" : "/" + name + ".webp";

  if (name === "hero") {
    return (
      <div className={"scrapbook scene-" + name} aria-hidden="true">
        {src && <img className={"art " + name} src={src} alt="" />}
      </div>
    );
  }
  return src ? <img className={"art " + name} src={src} alt="" /> : null;
}
