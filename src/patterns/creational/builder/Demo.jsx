import React, { useMemo, useState } from 'react';
import { PizzaBuilder, PizzaDirector, computePrice } from './pattern.js';

const TOPPINGS = ['mozzarella', 'basil', 'pepperoni', 'bacon', 'sausage', 'onion', 'mushroom', 'olives'];

export default function Demo() {
  const [size, setSize] = useState('M');
  const [crust, setCrust] = useState('classic');
  const [sauce, setSauce] = useState('tomato');
  const [cheese, setCheese] = useState('regular');
  const [toppings, setToppings] = useState(['mozzarella']);

  const pizza = useMemo(() => {
    // Step-by-step, fluent assembly - exactly the Builder chain, driven
    // by whatever the current UI state happens to be.
    const builder = new PizzaBuilder().setSize(size).setCrust(crust).setSauce(sauce).setCheeseLevel(cheese);
    toppings.forEach((t) => builder.addTopping(t));
    return builder.build();
  }, [size, crust, sauce, cheese, toppings]);

  const toggleTopping = (t) => {
    setToppings((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  };

  const loadRecipe = (recipe) => {
    const built = recipe === 'margherita' ? PizzaDirector.margherita() : PizzaDirector.meatFeast();
    setSize(built.size);
    setCrust(built.crust);
    setSauce(built.sauce);
    setCheese(built.cheeseLevel);
    setToppings(built.toppings);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        <button className="btn" onClick={() => loadRecipe('margherita')}>Director: Margherita recipe</button>
        <button className="btn" onClick={() => loadRecipe('meatFeast')}>Director: Meat Feast recipe</button>
      </div>

      <div className="two-col">
        <div>
          <div className="field">
            <label>Size</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="S">Small</option>
              <option value="M">Medium</option>
              <option value="L">Large</option>
            </select>
          </div>
          <div className="field">
            <label>Crust</label>
            <select value={crust} onChange={(e) => setCrust(e.target.value)}>
              <option value="classic">Classic</option>
              <option value="thin">Thin</option>
              <option value="deep-pan">Deep pan</option>
              <option value="stuffed">Stuffed</option>
            </select>
          </div>
          <div className="field">
            <label>Sauce</label>
            <select value={sauce} onChange={(e) => setSauce(e.target.value)}>
              <option value="tomato">Tomato</option>
              <option value="bbq">BBQ</option>
              <option value="white">White garlic</option>
            </select>
          </div>
          <div className="field">
            <label>Cheese level</label>
            <select value={cheese} onChange={(e) => setCheese(e.target.value)}>
              <option value="light">Light</option>
              <option value="regular">Regular</option>
              <option value="extra">Extra</option>
            </select>
          </div>
        </div>

        <div>
          <p className="section-label">Toppings</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TOPPINGS.map((t) => (
              <button
                key={t}
                className="btn"
                style={toppings.includes(t) ? { borderColor: 'var(--copper)', color: 'var(--copper)' } : undefined}
                onClick={() => toggleTopping(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="callout" style={{ marginTop: 20 }}>
        <strong>pizza.describe(): </strong>{pizza.describe()}
        <br />
        <strong>computePrice(pizza): </strong>${computePrice(pizza).toFixed(2)}
      </div>
    </div>
  );
}
