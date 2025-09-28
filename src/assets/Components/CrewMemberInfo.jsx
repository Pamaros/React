function CrewMemberInfo({ name, job }) {
  return (
    <div className="crew-member-info flex-column flex-column--center">
      <span className="crew-member-info--name">{name}</span>
      <span className="crew-member-info--job">{job}</span>
    </div>
  );
}

export default CrewMemberInfo;