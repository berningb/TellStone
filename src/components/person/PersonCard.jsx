/**
 * Person card - placeholder for Agent 9
 */
export default function PersonCard({ person }) {
  return <div>{person?.name ?? 'Person'}</div>
}
