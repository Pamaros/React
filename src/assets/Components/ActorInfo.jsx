function ActorInfo({ actorName, characterName, picture }) {
  return (
    <div className="actor-info flex-column flex-column--center">
      {!picture ? (
        <div className="actor-info--picture actor-info--picture--grey"></div>
      ) : (
        <img
          className="actor-info--picture"
          src={`https://image.tmdb.org/t/p/w500/${picture}`}
        ></img>
      )}

      <span>{actorName}</span>
      <span>{characterName}</span>
    </div>
  );
}

export default ActorInfo;
