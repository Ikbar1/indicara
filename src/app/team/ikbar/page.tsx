// Existing links to the previously published static profile still work.
const portfolio = "https://ikbar1.github.io/";

export default function Member() {
  return (
    <>
      <meta httpEquiv="refresh" content={"0;url=" + portfolio} />
      <p className="wrap py-14">
        <a className="under" href={portfolio}>
          Asyam Ikbar Ariyanto ↗
        </a>
      </p>
    </>
  );
}
