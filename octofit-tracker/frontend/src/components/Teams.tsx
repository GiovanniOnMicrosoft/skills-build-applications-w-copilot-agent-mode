import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = {
  name: string;
  mascot?: string;
  members?: string[];
};

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => {
        if (active) setTeams(data.teams);
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load teams');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <CapabilityCard title="Teams" description="Manage teams and members." status="Loading teams" />;
  }

  if (error) {
    return <CapabilityCard title="Teams" description="Manage teams and members." alert={`Unable to load teams: ${error}`} />;
  }

  if (teams.length === 0) {
    return <CapabilityCard title="Teams" description="Manage teams and members." status="No teams found" />;
  }

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <p>Manage teams and members.</p>
        <ul className="mb-0">
          {teams.map((team, index) => (
            <li key={`${team.name}-${index}`}>
              {team.name}
              {team.members && team.members.length > 0 ? ` - ${team.members.length} member${team.members.length === 1 ? '' : 's'}` : ''}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
