import { useDispatch, useSelector } from 'react-redux';
import { addToTeam, removeFromTeam, selectTeam, MAX_TEAM_SIZE } from '../../store/teamSlice';
import { Btn } from './TeamButton.styles';

export default function TeamButton({ name, inline = false }) {
  const dispatch = useDispatch();
  const team = useSelector(selectTeam);
  const inTeam = team.includes(name);
  const teamFull = team.length >= MAX_TEAM_SIZE;
  const disabled = !inTeam && teamFull;

  const handleClick = (e) => {
    e.stopPropagation();
    if (inTeam) dispatch(removeFromTeam(name));
    else if (!teamFull) dispatch(addToTeam(name));
  };

  return (
    <Btn
      $inTeam={inTeam}
      $disabled={disabled}
      $inline={inline}
      disabled={disabled}
      onClick={handleClick}
      title={inTeam ? 'Quitar del equipo' : teamFull ? 'Equipo lleno (6/6)' : 'Agregar al equipo'}
    >
      {inline
        ? (inTeam ? '★ En el equipo' : teamFull ? 'Equipo lleno' : '☆ Agregar al equipo')
        : (inTeam ? '★' : '☆')}
    </Btn>
  );
}
