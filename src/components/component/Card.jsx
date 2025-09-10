export const Card = ({ contry, captial, population, fact }) => {
  return (
    <div className="bg-slate-100 hover:scale-105 text-slate-900 rounded-2xl p-5 flex flex-col gap-3 shadow-md hover:shadow-xl transition-all duration-300">
      <h1 className="font-bold text-2xl">{contry}</h1>
      <h2>
        <span className="font-semibold">Capital:</span> {captial}
      </h2>
      <h2>
        <span className="font-semibold">Population:</span> {population}
      </h2>
      <h2>
        <span className="font-semibold">Interesting Fact:</span> {fact}
      </h2>
    </div>
  );
};