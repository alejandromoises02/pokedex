import { Card, Circle, Line, BadgeRow, Badge } from './SkeletonCard.styles';

export default function SkeletonCard() {
  return (
    <Card>
      <Circle />
      <Line $width="40%" $height="9px" />
      <Line $width="65%" $height="11px" />
      <BadgeRow>
        <Badge />
        <Badge />
      </BadgeRow>
    </Card>
  );
}
