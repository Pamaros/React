import CrewMemberInfo from "./CrewMemberInfo";
import ActorInfo from "./ActorInfo";

function MembersInfo({ isCrew, memberList }) {
  const type = isCrew ? "crew" : "cast";

  return (
    <>
      {memberList[type].length > 0 && (
        <>
          <h2>{type.charAt(0).toUpperCase() + type.slice(1)}</h2>
          <div className="horizontal-scroll">
            {isCrew
              ? memberList.crew.map((member) => (
                  <CrewMemberInfo
                    name={member.original_name}
                    job={member.job}
                  />
                ))
              : memberList.cast.map((member) => (
                  <ActorInfo
                    actorName={member.original_name}
                    picture={member.profile_path}
                    characterName={member.character}
                  />
                ))}
          </div>
        </>
      )}
    </>
  );
}

export default MembersInfo;
