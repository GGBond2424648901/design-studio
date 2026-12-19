export function endpoint(
  value = process.env.DESIGN_STUDIO_URL || "http://127.0.0.1:4290",
) {
  const url = new URL(value);
  if (
    url.origin !== value.replace(/\/$/, "") ||
    !(
      url.protocol === "https:" ||
      (url.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))
    )
  )
    throw Error("需要不含凭据、路径或参数的 HTTPS 站点，或本机 HTTP 地址");
  return url.origin;
}
