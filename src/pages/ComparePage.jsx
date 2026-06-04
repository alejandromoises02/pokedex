import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, Legend, Tooltip,
} from 'recharts';
import { useGetPokemonByNameQuery } from '../store/pokemonApi';
import { getTypeColor } from '../utils/typeColors';
import { darkenHex } from '../utils/color';
import PokemonSelector from '../components/ui/PokemonSelector';
import {
  Page, Title, SelectorsRow, SelectorGroup, SelectorLabel, VsLabel,
  CompareSection, ChartWrapper, ChartTitle,
  StatsSection, StatRow, StatLabel, StatValue, BarLeft, BarRight,
  BackLink,
} from './ComparePage.styles';

const STAT_LABELS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'Sp.ATK',
  'special-defense': 'Sp.DEF',
  speed: 'SPD',
};

const schema = Yup.object({
  pokemon1: Yup.string().required('Seleccioná un Pokémon'),
  pokemon2: Yup.string()
    .required('Seleccioná un Pokémon')
    .test('different', 'No puede ser el mismo Pokémon', function (val) {
      return val !== this.parent.pokemon1;
    }),
});

function CompareStatRow({ label, v1, v2, color1, color2 }) {
  const max = 255;
  const w1 = v1 > v2;
  const w2 = v2 > v1;
  return (
    <StatRow>
      <StatValue $winner={w1} $color={color1}>{v1}</StatValue>
      <BarLeft  $pct={(v1 / max) * 100} $color={color1} $winner={w1} />
      <StatLabel>{label}</StatLabel>
      <BarRight $pct={(v2 / max) * 100} $color={color2} $winner={w2} />
      <StatValue $winner={w2} $color={color2} $right>{v2}</StatValue>
    </StatRow>
  );
}

export default function ComparePage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { pokemon1: '', pokemon2: '' },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: () => {},
  });

  const p1 = formik.values.pokemon1;
  const p2 = formik.values.pokemon2;
  const canCompare = !!p1 && !!p2 && p1 !== p2;

  const { data: data1 } = useGetPokemonByNameQuery(p1, { skip: !p1 });
  const { data: data2 } = useGetPokemonByNameQuery(p2, { skip: !p2 });

  const typeColor1 = data1 ? getTypeColor(data1.types[0].type.name) : '#94a3b8';
  const typeColor2 = data2 ? getTypeColor(data2.types[0].type.name) : '#94a3b8';
  const color1 = typeColor1;
  const color2 = typeColor1 === typeColor2 ? darkenHex(typeColor2, 0.35) : typeColor2;

  const radarData = canCompare && data1 && data2
    ? data1.stats.map(({ stat, base_stat }) => ({
        stat: STAT_LABELS[stat.name] ?? stat.name,
        [p1]: base_stat,
        [p2]: data2.stats.find((s) => s.stat.name === stat.name)?.base_stat ?? 0,
      }))
    : null;

  return (
    <Page>
      <Title>Comparar Pokémon</Title>

      <SelectorsRow>
        <SelectorGroup>
          <SelectorLabel $color={color1}>Pokémon 1</SelectorLabel>
          <PokemonSelector
            value={p1}
            onChange={(v) => { formik.setFieldValue('pokemon1', v); formik.setFieldTouched('pokemon1', true); }}
            exclude={p2}
            placeholder="Buscar Pokémon 1..."
            accentColor={color1}
            error={formik.touched.pokemon1 && formik.errors.pokemon1}
          />
        </SelectorGroup>
        <VsLabel>VS</VsLabel>
        <SelectorGroup>
          <SelectorLabel $color={color2}>Pokémon 2</SelectorLabel>
          <PokemonSelector
            value={p2}
            onChange={(v) => { formik.setFieldValue('pokemon2', v); formik.setFieldTouched('pokemon2', true); }}
            exclude={p1}
            placeholder="Buscar Pokémon 2..."
            accentColor={color2}
            error={formik.touched.pokemon2 && formik.errors.pokemon2}
          />
        </SelectorGroup>
      </SelectorsRow>

      {canCompare && radarData && data1 && data2 && (
        <CompareSection>
          <ChartWrapper>
            <ChartTitle>Estadísticas base</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid stroke="#eee" />
                <PolarAngleAxis
                  dataKey="stat"
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#999' }}
                />
                <Radar
                  name={p1}
                  dataKey={p1}
                  stroke={color1}
                  fill={color1}
                  fillOpacity={0.3}
                />
                <Radar
                  name={p2}
                  dataKey={p2}
                  stroke={color2}
                  fill={color2}
                  fillOpacity={0.3}
                />
                <Legend
                  formatter={(v) => (
                    <span style={{ textTransform: 'capitalize', fontSize: 12 }}>{v}</span>
                  )}
                />
                <Tooltip
                  formatter={(val, name) => [val, <span style={{ textTransform: 'capitalize' }}>{name}</span>]}
                />
              </RadarChart>
            </ResponsiveContainer>
          </ChartWrapper>

          <StatsSection>
            <ChartTitle style={{ marginBottom: 16 }}>
              <span style={{ color: color1, textTransform: 'capitalize' }}>{p1}</span>
              {'  '}·{'  '}
              <span style={{ color: color2, textTransform: 'capitalize' }}>{p2}</span>
            </ChartTitle>
            {data1.stats.map(({ stat, base_stat }) => {
              const v2 = data2.stats.find((s) => s.stat.name === stat.name)?.base_stat ?? 0;
              return (
                <CompareStatRow
                  key={stat.name}
                  label={STAT_LABELS[stat.name] ?? stat.name}
                  v1={base_stat}
                  v2={v2}
                  color1={color1}
                  color2={color2}
                />
              );
            })}
          </StatsSection>
        </CompareSection>
      )}

      <BackLink onClick={() => navigate('/')}>← Volver al Pokédex</BackLink>
    </Page>
  );
}
