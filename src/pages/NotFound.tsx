import { Link } from "react-router-dom";

const NotFound = () => (
  <main data-role="salaried" className="paper p-table grid min-h-screen overflow-hidden place-items-center p-6 text-center">
    <div className="glass relative grid aspect-square w-full max-w-md place-content-center gap-5 rounded-full p-12 text-white">
      <h1 className="text-3xl font-extrabold leading-tight">Nothing in focus here</h1>
      <Link to="/" className="grid min-h-11 place-items-center font-bold underline underline-offset-4">Back to ImpactLens</Link>
    </div>
  </main>
);

export default NotFound;
