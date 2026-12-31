const sprites = {
  cat: (
    <>
      <path fill="#13284a" d="M2 2h2v1h1v1h1v1h4V4h1V3h1V2h2v5h1v5h-1v1h-2v1H4v-1H2v-1H1V7h1z" />
      <path fill="white" d="M3 3h1v1h1v1h1v1h4V5h1V4h1V3h1v5h1v3h-1v1h-2v1H5v-1H3v-1H2V8h1z" />
      <path fill="#fb99a9" d="M3 5h1v1h1v1H3zm10 0h-1v1h-1v1h2zM3 10h2v1H3zm8 0h2v1h-2z" />
      <path fill="#122542" d="M5 8h1v2H5zm5 0h1v2h-1zm-3 2h2v1H7zM0 9h3v1H0zm13 0h3v1h-3z" />
    </>
  ),
  folder: (
    <>
      <path fill="#854e16" d="M1 3h6v1h7v3h2v2h-1v3h-1v2H0V4h1z" />
      <path fill="#ffa528" d="M1 4h5v1h7v6H1z" />
      <path fill="#fff9d5" d="M2 6h11v4H2z" />
      <path fill="#ffcf4c" d="M3 8h12v1h-1v3h-1v1H1v-2h1V9h1z" />
      <path fill="#ffef98" d="M3 8h11v1H3z" />
    </>
  ),
  book: (
    <>
      <path fill="#742636" d="M3 1h11v14H2V2h1z" />
      <path fill="#f85552" d="M3 2h10v9H3z" />
      <path fill="#b42039" d="M4 2h1v9H4z" />
      <path fill="#fff5dd" d="M3 12h10v2H3zM6 4h6v3H6z" />
      <path fill="#ffb647" d="M7 5h4v1H7z" />
    </>
  ),
  briefcase: (
    <>
      <path fill="#633814" d="M5 2h6v3h4v9H1V5h4zm1 1v2h4V3z" fillRule="evenodd" />
      <path fill="#bf6c37" d="M2 6h12v7H2z" />
      <path fill="#f6ab62" d="M2 6h12v3H2z" />
      <path fill="#713211" d="M2 9h12v1H2z" />
      <path fill="#ffe379" d="M7 8h2v3H7z" />
    </>
  ),
  medal: (
    <>
      <path fill="#a52433" d="M4 9h8v6h-2v-1H9v-1H7v1H6v1H4z" />
      <path fill="#b36a04" d="M6 1h4v1h2v2h1v4h-1v2h-2v1H6v-1H4V8H3V4h1V2h2z" />
      <path fill="#ffc520" d="M6 2h4v1h2v5h-2v2H6V9H5V8H4V4h1V3h1z" />
      <path fill="#fff6ae" d="M7 3h2v2h2v2H9v2H7V7H5V5h2z" />
    </>
  ),
  talk: (
    <>
      <path fill="#1b6955" d="M2 2h12v1h1v8h-1v1H8v1H6v1H4v-2H2v-1H1V3h1z" />
      <path fill="#7fe9c1" d="M2 3h12v8H7v1H5v-1H2z" />
      <path fill="white" d="M3 3h10v1H3z" />
      <path fill="#163d53" d="M4 6h2v2H4zm3 0h2v2H7zm3 0h2v2h-2z" />
    </>
  ),
  paper: (
    <>
      <path fill="#214579" d="M2 1h9v1h1v1h1v1h1v11H2z" />
      <path fill="#e2f2ff" d="M3 2h7v3h3v9H3z" />
      <path fill="#367cc4" d="M4 6h8v1H4zm0 2h8v1H4zm0 2h5v1H4z" />
    </>
  ),
  blossom: (
    <>
      <path
        fill="#cb4670"
        d="M6 0h4v1h1v3h3v1h2v4h-1v1h-3v1h1v3h-1v1H9v-1H7v1H4v-1H3v-3h1v-1H1V9H0V5h2V4h3V1h1z"
      />
      <path fill="#ff92bb" d="M6 1h4v4h4v1h1v3h-4v3h1v2H9v-2H7v2H4v-2h1V9H1V6h1V5h4z" />
      <path fill="#ffd0df" d="M6 1h4v1H7v2H6zM2 5h2v1H2zm10 0h2v1h-2zM4 12h1v2H4z" />
      <path fill="#ffe675" d="M7 6h2v1h1v2H9v1H7V9H6V7h1z" />
    </>
  ),
};

export type Sprite = keyof typeof sprites;

export default function Pixel({ name, size = 20 }: { name: Sprite; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {sprites[name]}
    </svg>
  );
}
