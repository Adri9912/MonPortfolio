import { profile } from '../data/portfolio';

export function Availability({ className }) {
  return (
    <p className={`availability ${className}`}>
      <span>Recherche une alternance à partir de <strong>{profile.availabilityDate}</strong></span>
    </p>
  );
}
