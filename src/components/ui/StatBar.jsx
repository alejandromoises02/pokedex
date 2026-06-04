import { useState, useEffect } from 'react';
import { Container, Label, Value, Track, Fill } from './StatBar.styles';

const STAT_MAX = 255;

const STAT_LABELS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'Sp.ATK',
  'special-defense': 'Sp.DEF',
  speed: 'SPD',
};

export default function StatBar({ name, value, color }) {
  const [animated, setAnimated] = useState(false);
  const label = STAT_LABELS[name] ?? name;
  const pct = Math.round((value / STAT_MAX) * 100);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <Container>
      <Label>{label}</Label>
      <Value $color={color}>{value}</Value>
      <Track>
        <Fill $pct={animated ? pct : 0} $color={color} />
      </Track>
    </Container>
  );
}
