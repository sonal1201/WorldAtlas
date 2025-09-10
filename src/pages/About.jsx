import { Card } from "../components/component/Card";
import countryFaact from "../api/countryData"; // make sure default export

export const About = () => {
  return (
    <section className="w-screen bg-slate-900 px-10 py-16 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold">
            About WorldAtlas: Your Gateway to the World
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8">
          {countryFaact.map((country) => (
            <Card
              key={country.id}
              contry={country.country}
              captial={country.capital}
              population={country.population}
              fact={country.interestingFact}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
