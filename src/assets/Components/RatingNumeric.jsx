import Star from "../icons/star-svgrepo-com.svg";

function RatingNumeric({ rating }) {
  const roundedRating = Math.round(rating * 10) / 10;

  return (
    <div className="rating-numeric--ctn flex-row">
      <div
        className="rating-numeric--star"        
      ></div>
      <span className="rating-numeric--value">{roundedRating}/10</span>
    </div>
  );
}

export default RatingNumeric;
